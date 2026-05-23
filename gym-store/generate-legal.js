/**
 * Module 3 — Legal page generator
 * Generates Privacy Policy, Terms of Service, and Returns Policy via Claude.
 * ALL output is flagged for human review — do NOT publish without reading.
 *
 * Usage: node generate-legal.js
 */

import 'dotenv/config';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { callClaude } from './lib/claude.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR   = join(__dirname, 'legal');
mkdirSync(OUT_DIR, { recursive: true });

const STORE_NAME = process.env.STORE_NAME || 'YOUR STORE NAME';
const STORE_URL  = process.env.SHOPIFY_SHOP_URL || 'your-store.myshopify.com';

const pages = [
  {
    name: 'privacy-policy',
    title: 'Privacy Policy',
    prompt: `Write a GDPR-compliant Privacy Policy for a Dutch e-commerce store called "${STORE_NAME}" (${STORE_URL}).
The store sells print-on-demand apparel via Printify and Shopify, targets EU customers, and uses MailerLite for email.
Include: data controller identity, data collected, purposes, legal basis, retention, data subject rights, cookies, third-party processors.
Write in Dutch and English (side by side or sectioned).
Format as HTML ready for a Shopify page.
Do NOT invent a business address — leave [BUSINESS ADDRESS] as a placeholder.`,
  },
  {
    name: 'terms-of-service',
    title: 'Terms of Service',
    prompt: `Write Terms of Service for a Dutch e-commerce store called "${STORE_NAME}" (${STORE_URL}).
Print-on-demand apparel. EU customers. Governed by Dutch law.
Include: acceptance, products/pricing, order process, shipping, 14-day EU return right, liability limits, IP ownership, dispute resolution.
Write in Dutch and English.
Format as HTML ready for a Shopify page.
Leave [BUSINESS ADDRESS] and [KVK_NUMBER] as placeholders.`,
  },
  {
    name: 'returns-policy',
    title: 'Returns & Refunds Policy',
    prompt: `Write a Returns & Refunds Policy for a Dutch print-on-demand store called "${STORE_NAME}".
Key facts: 14-day EU consumer return right is mandatory. POD items are made-to-order (note this clearly).
Explain: how to initiate a return, who pays return shipping, refund timeline, exceptions (personalised items).
Write in Dutch and English.
Format as HTML ready for a Shopify page.`,
  },
];

for (const page of pages) {
  console.log(`\n[legal] Generating ${page.title}…`);
  const html = await callClaude({
    system: 'You are a Dutch e-commerce legal copywriter. Output only valid HTML. No preamble, no explanations.',
    user: page.prompt,
    maxTokens: 4096,
  });

  const outPath = join(OUT_DIR, `${page.name}.html`);
  const content = `<!-- ⚠️ HUMAN REVIEW REQUIRED BEFORE PUBLISHING ⚠️ -->\n<!-- Generated on ${new Date().toISOString()} -->\n<!-- Replace all [...] placeholders with real values -->\n\n${html}`;
  writeFileSync(outPath, content, 'utf8');
  console.log(`[legal] ✅ Saved to legal/${page.name}.html — review before publishing`);
}

console.log('\n⚠️  ALL LEGAL PAGES REQUIRE HUMAN REVIEW BEFORE GOING LIVE');
console.log('   Replace all [...] placeholders with real business details.');
console.log('   Consider having a lawyer review, especially the Privacy Policy.\n');
