/**
 * Module 3 — Live Publisher
 *
 * Requires explicit --go-live flag. Never auto-publishes.
 * Runs EU compliance checklist before proceeding.
 *
 * Usage:
 *   node publish.js --go-live          — publish all approved draft products
 *   node publish.js --go-live --id=42  — publish single product by DB id
 */

import 'dotenv/config';
import * as readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { getDb } from './lib/db.js';
import { publishProduct, unpublishProduct } from './lib/shopify.js';

const GO_LIVE  = process.argv.includes('--go-live');
const ID_ARG   = process.argv.find(a => a.startsWith('--id='));
const SINGLE_ID = ID_ARG ? parseInt(ID_ARG.split('=')[1]) : null;

const EU_CHECKLIST = [
  'KvK registration complete (~€80, kvk.nl)',
  'VAT number obtained OR confirmed under €10,000 OSS threshold',
  'Privacy Policy reviewed by human, live on store',
  'Terms of Service reviewed by human, live on store',
  'Return Policy live (14-day EU consumer right — mandatory)',
  'Cookie consent banner active',
  'All prices displayed including VAT',
  'Business address on store (required by Dutch law)',
  'Moneybird or similar accounting software set up',
  'Physical product samples ordered and reviewed',
];

async function run() {
  if (!GO_LIVE) {
    console.log('\n⚠️  Safety: --go-live flag required to publish products.');
    console.log('   This prevents accidental publishing during testing.');
    console.log('\n   node publish.js --go-live\n');
    process.exit(0);
  }

  const rl = readline.createInterface({ input, output });

  console.log('\n╔══════════════════════════════════════════════════════════════╗');
  console.log('║             EU COMPLIANCE CHECKLIST                        ║');
  console.log('║         Complete every item before going live               ║');
  console.log('╚══════════════════════════════════════════════════════════════╝\n');

  for (let i = 0; i < EU_CHECKLIST.length; i++) {
    const ans = await rl.question(`[${i + 1}/${EU_CHECKLIST.length}] ${EU_CHECKLIST[i]}\n    Confirmed? (yes/no): `);
    if (ans.trim().toLowerCase() !== 'yes') {
      console.log(`\n❌ Blocked: "${EU_CHECKLIST[i]}" not confirmed.`);
      console.log('   Complete this requirement first, then re-run.\n');
      rl.close();
      process.exit(1);
    }
  }

  console.log('\n✅ EU checklist passed.\n');

  const confirm = await rl.question('Type PUBLISH to confirm going live: ');
  if (confirm.trim() !== 'PUBLISH') {
    console.log('\nAborted. No products published.\n');
    rl.close();
    process.exit(0);
  }

  const db = getDb();
  const query = SINGLE_ID
    ? db.prepare("SELECT * FROM products WHERE id=? AND status='draft'").all(SINGLE_ID)
    : db.prepare("SELECT * FROM products WHERE status='draft'").all();

  if (query.length === 0) {
    console.log('\nNo draft products to publish.\n');
    rl.close();
    return;
  }

  for (const product of query) {
    console.log(`\n[publish] Publishing: ${product.title} (Shopify ${product.shopify_id})`);
    try {
      await publishProduct(product.shopify_id);
      db.prepare("UPDATE products SET status='live' WHERE id=?").run(product.id);
      console.log(`[publish] ✅ Live: ${product.title}`);
    } catch (err) {
      console.error(`[publish] ❌ Failed: ${err.message}`);
    }
  }

  console.log('\n[publish] Done.\n');
  rl.close();
}

run().catch(err => { console.error(err); process.exit(1); });
