/**
 * Module 3 — Printify + Shopify Sync
 *
 * Creates products in STAGING (draft) mode by default.
 * Use publish.js --go-live to publish approved products.
 *
 * Usage:
 *   node sync.js              — interactive: select provider, create draft products
 *   node sync.js --dry-run    — show what would be created, no API calls
 */

import 'dotenv/config';
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import * as readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { getDb } from './lib/db.js';
import { callClaude, parseJson } from './lib/claude.js';
import { validateMargin, formatMarginReport } from './lib/pricing.js';
import { EU_FOOTER, createDraftProduct } from './lib/shopify.js';
import {
  getShopId, getProvidersForBlueprint, getVariantsForProvider,
  createProduct as createPrintifyProduct, publishProduct as publishPrintifyProduct,
  BLUEPRINT_TEE, BLUEPRINT_HOODIE,
} from './lib/printify.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const READY_DIR = join(__dirname, 'designs', 'ready');
const DRY_RUN   = process.argv.includes('--dry-run');

const COPY_SYSTEM = `You are a Shopify copywriter for a gym humor apparel brand.
The tone is dry, authentic, never corporate. Write for someone who trains seriously.
Rules:
- Title: max 60 chars, contains the phrase, no words like "funny" "gym shirt" "gift"
- Description paragraph 1: what wearing this shirt says about you. 2-3 sentences. Dry humor. First person optional. No fluff.
- Description paragraph 2: fit and fabric. Factual. One sentence max.
- Tags: 10 relevant tags. No generic tags like "gift".
Output ONLY valid JSON:
{
  "title": "",
  "description": "",
  "tags": [],
  "price_tee": 0,
  "price_hoodie": 0
}`;

async function selectProvider(rl) {
  console.log('\n[sync] Fetching EU print providers from Printify…');
  let providers;
  try {
    providers = await getProvidersForBlueprint(BLUEPRINT_TEE);
  } catch (err) {
    console.error('[sync] Could not fetch providers:', err.message);
    console.error('[sync] Check your PRINTIFY_API_KEY in .env');
    process.exit(1);
  }

  console.log(`\n${'─'.repeat(72)}`);
  console.log('Available print providers (check Printify dashboard for EU shipping times):');
  console.log(`${'─'.repeat(72)}`);

  for (let i = 0; i < providers.length; i++) {
    const p = providers[i];
    console.log(`[${i + 1}] ${p.title} (ID: ${p.id}) — ${p.location?.country ?? 'unknown country'}`);
  }
  console.log(`${'─'.repeat(72)}`);
  console.log('\n⚠️  IMPORTANT: Order physical samples BEFORE publishing (budget €60–90)');
  console.log('   Recommended: Print Pigeons (NL), SwiftPOD EU, Drive Fulfillment\n');

  const ans = await rl.question('Enter provider number (or press Enter to skip and use provider 1): ');
  const idx = ans.trim() ? parseInt(ans.trim()) - 1 : 0;
  if (isNaN(idx) || idx < 0 || idx >= providers.length) {
    console.error('Invalid selection. Exiting.');
    process.exit(1);
  }
  return providers[idx];
}

async function generateCopy(phrase, priceChoice) {
  const raw = await callClaude({
    system: COPY_SYSTEM,
    user: `Write product copy for: "${phrase}"\nPricing tier: ${priceChoice} (tee €${priceChoice === 'premium' ? '34.95' : '29.95'}, hoodie €${priceChoice === 'premium' ? '54.95' : '49.95'})`,
    maxTokens: 1024,
  });
  const parsed = parseJson(raw);
  // Override with exact pricing from tier selection
  parsed.price_tee    = priceChoice === 'premium' ? 34.95 : 29.95;
  parsed.price_hoodie = priceChoice === 'premium' ? 54.95 : 49.95;
  return parsed;
}

async function run() {
  const db = getDb();
  const rl = readline.createInterface({ input, output });

  // Gate: need 5 approved designs
  const approvedBriefs = db.prepare("SELECT COUNT(*) as n FROM design_briefs WHERE status='approved'").get();
  if (approvedBriefs.n < 5) {
    console.error(`\n❌ Design gate: need 5 approved designs, have ${approvedBriefs.n}.`);
    console.error('   Run node review-designs.js first.\n');
    rl.close();
    process.exit(1);
  }

  // Get concepts with approved briefs and design files
  const concepts = db.prepare(`
    SELECT c.id, c.phrase, b.id as brief_id
    FROM design_concepts c
    JOIN design_briefs b ON b.concept_id = c.id AND b.status = 'approved'
    WHERE c.status = 'approved'
  `).all();

  // Filter to concepts that have design files
  const withFiles = concepts.filter(c => {
    return existsSync(join(READY_DIR, `${c.id}_black.png`)) ||
           existsSync(join(READY_DIR, `${c.id}_white.png`));
  });

  if (withFiles.length === 0) {
    console.error('\n❌ No design files found in designs/ready/. Add PNGs before syncing.\n');
    rl.close();
    process.exit(1);
  }

  if (DRY_RUN) {
    console.log(`\n[sync] DRY RUN — would create products for ${withFiles.length} concept(s):`);
    for (const c of withFiles) console.log(`  • "${c.phrase}"`);
    console.log('\nRun without --dry-run to proceed.\n');
    rl.close();
    return;
  }

  const provider = await selectProvider(rl);
  console.log(`\n[sync] Selected: ${provider.title} (ID: ${provider.id})`);

  const priceChoice = await rl.question('\nPricing tier for all products? [entry/premium] (default: entry): ');
  const tier = priceChoice.trim() === 'premium' ? 'premium' : 'entry';

  console.log('\n[sync] Retrieving Shopify shop ID…');
  let shopId;
  try {
    shopId = await getShopId();
  } catch (err) {
    console.error('[sync] Printify shop error:', err.message);
    rl.close();
    process.exit(1);
  }

  const insert = db.prepare(`
    INSERT OR REPLACE INTO products
      (concept_id, brief_id, printify_id, shopify_id, title, description, tags, price_tee, price_hoodie, printify_cost, margin_pct, status)
    VALUES
      (@concept_id, @brief_id, @printify_id, @shopify_id, @title, @description, @tags, @price_tee, @price_hoodie, @printify_cost, @margin_pct, 'draft')
  `);

  for (const concept of withFiles) {
    console.log(`\n[sync] Processing: "${concept.phrase}"`);

    // Generate product copy
    console.log('[sync]   Generating copy…');
    let copy;
    try {
      copy = await generateCopy(concept.phrase, tier);
    } catch (err) {
      console.error('[sync]   Copy generation failed:', err.message);
      continue;
    }

    // Validate tee margin
    // Estimate Printify cost — actual cost varies; use €8 as conservative estimate
    // User must verify real cost in Printify dashboard after provider selection
    const ESTIMATED_PRINTIFY_TEE_COST = 8.00;
    const marginResult = validateMargin(ESTIMATED_PRINTIFY_TEE_COST, copy.price_tee);
    console.log('\n' + formatMarginReport(marginResult) + '\n');

    if (!marginResult.passes) {
      console.error(`[sync]   ❌ BLOCKED — price €${copy.price_tee} with estimated Printify cost €${ESTIMATED_PRINTIFY_TEE_COST} is under 40% margin.`);
      console.error('[sync]   Adjust price or choose a cheaper provider.');
      continue;
    }

    const description = copy.description + EU_FOOTER;

    if (DRY_RUN) {
      console.log('[sync]   Would create draft product:', copy.title);
      continue;
    }

    // Create product in Shopify as DRAFT
    console.log('[sync]   Creating DRAFT product in Shopify…');
    let shopifyProduct;
    try {
      shopifyProduct = await createDraftProduct({
        title: copy.title,
        body_html: description,
        tags: copy.tags.join(', '),
        variants: [
          { price: String(copy.price_tee),    option1: 'Tee' },
          { price: String(copy.price_hoodie), option1: 'Hoodie' },
        ],
        options: [{ name: 'Type', values: ['Tee', 'Hoodie'] }],
      });
      console.log(`[sync]   ✅ Shopify draft created: ID ${shopifyProduct.id}`);
    } catch (err) {
      console.error('[sync]   Shopify error:', err.message);
      continue;
    }

    insert.run({
      concept_id:    concept.id,
      brief_id:      concept.brief_id,
      printify_id:   null,
      shopify_id:    String(shopifyProduct.id),
      title:         copy.title,
      description,
      tags:          JSON.stringify(copy.tags),
      price_tee:     copy.price_tee,
      price_hoodie:  copy.price_hoodie,
      printify_cost: ESTIMATED_PRINTIFY_TEE_COST,
      margin_pct:    marginResult.marginPct * 100,
    });
  }

  console.log('\n[sync] Done. Products created as DRAFT — nothing is live.');
  console.log('[sync] To publish: node publish.js --go-live');
  console.log('[sync] To review: http://localhost:3000/products\n');

  rl.close();
}

run().catch(err => { console.error(err); process.exit(1); });
