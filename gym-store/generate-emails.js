/**
 * Module 4 — Email Flow Generator
 * Generates all email templates via Claude and creates flows in MailerLite.
 * All templates saved to /email-templates/ for human review before activation.
 *
 * Usage: node generate-emails.js
 */

import 'dotenv/config';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { callClaude } from './lib/claude.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, 'email-templates');
mkdirSync(OUT_DIR, { recursive: true });

if (!process.env.MAILERLITE_API_KEY) {
  console.error('\n❌ MAILERLITE_API_KEY not set in .env\n');
  process.exit(1);
}

const ML_BASE = 'https://connect.mailerlite.com/api';
const ML_HEADERS = {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${process.env.MAILERLITE_API_KEY}`,
};

async function mlPost(path, body) {
  const res = await fetch(`${ML_BASE}${path}`, {
    method: 'POST', headers: ML_HEADERS, body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`MailerLite POST ${path} → ${res.status}: ${text}`);
  }
  return res.json();
}

const EMAIL_SYSTEM = `You are an email copywriter for a gym humor apparel brand.
Tone: dry, authentic, never corporate. Write for someone who trains seriously.
Output ONLY valid HTML email content (body section only, no full HTML document).
Keep it short. Under 200 words per email.`;

const emails = [
  // Welcome sequence
  {
    name: 'welcome-1-immediate',
    flow: 'welcome',
    delay: 0,
    subject: "You're in. Try not to skip leg day.",
    prompt: `Write a welcome email for a gym humor apparel brand. This is the first email after signup.
Include: short dry-humor brand intro, one hero product mention, call to action to shop.
No fluff. No corporate tone. Gym-authentic. Under 150 words.`,
  },
  {
    name: 'welcome-2-day3',
    flow: 'welcome',
    delay: 3,
    subject: 'Why we exist (3 sentences)',
    prompt: `Write "why this brand exists" email for a gym humor apparel brand.
Three sentences max explaining the brand's reason for being. Dry, honest, no mission statement corporate speak.
Add a simple CTA.`,
  },
  {
    name: 'welcome-3-day7',
    flow: 'welcome',
    delay: 7,
    subject: 'What other people who skip rest days are wearing',
    prompt: `Write a "best sellers" email for a gym humor apparel brand. Dry humor.
No fake urgency. No "limited time" nonsense. Just show 2-3 products with short punchy descriptions.
Social proof optional but keep it real.`,
  },
  // Abandoned cart
  {
    name: 'cart-1-1hr',
    flow: 'abandoned_cart',
    delay: 0,
    subject: 'Your cart is still waiting. Like you waiting for the squat rack.',
    prompt: `Write an abandoned cart reminder email for a gym humor apparel brand.
Dry humor tied to gym waiting (waiting for equipment, etc). One-liner callback to leaving the cart.
Short. Under 100 words. CTA to return to cart.`,
  },
  {
    name: 'cart-2-24hr',
    flow: 'abandoned_cart',
    delay: 1,
    subject: 'Last call. Then it is just a missed PR.',
    prompt: `Write a final abandoned cart nudge email for a gym humor apparel brand.
Include a 10% discount code placeholder: [DISCOUNT_CODE].
Dry, not pushy. One final joke about leaving gains on the table. Under 120 words.`,
  },
  // Post-purchase
  {
    name: 'post-purchase-1-confirm',
    flow: 'post_purchase',
    delay: 0,
    subject: 'Order confirmed. Now do not skip training.',
    prompt: `Write an order confirmation email for a gym humor apparel brand.
Confirm the order briefly. Dry humor. Tell them to tag the brand when the shirt arrives.
Include placeholder: [ORDER_NUMBER]. Under 100 words.`,
  },
  {
    name: 'post-purchase-2-day7',
    flow: 'post_purchase',
    delay: 7,
    subject: 'How is the shirt? (Honest question.)',
    prompt: `Write a review request email for a gym humor apparel brand, sent 7 days after purchase.
Ask for a review. No begging. Dry humor.
Include a referral offer placeholder: [REFERRAL_CODE] for 10% off next order.
Under 120 words.`,
  },
];

const unsubLine = `<p style="font-size:12px;color:#888;margin-top:32px">
  You're receiving this because you signed up at [STORE_URL].<br>
  <a href="[UNSUBSCRIBE_URL]">Unsubscribe</a> | <a href="[PRIVACY_URL]">Privacy Policy</a>
</p>`;

for (const email of emails) {
  console.log(`\n[emails] Generating: ${email.name}…`);
  const body = await callClaude({
    system: EMAIL_SYSTEM,
    user: email.prompt,
    maxTokens: 800,
  });

  const html = `<!-- ⚠️ HUMAN REVIEW REQUIRED BEFORE ACTIVATING ⚠️ -->
<!-- Flow: ${email.flow} | Delay: day ${email.delay} -->
<!-- Subject: ${email.subject} -->

<div style="max-width:600px;margin:0 auto;font-family:system-ui,sans-serif;background:#fff;padding:32px;color:#111">

${body}

${unsubLine}
</div>`;

  writeFileSync(join(OUT_DIR, `${email.name}.html`), html, 'utf8');
  console.log(`[emails] ✅ Saved email-templates/${email.name}.html`);
}

// Create MailerLite automation groups (campaigns need to be set up manually in UI)
console.log('\n[emails] Creating MailerLite groups for each flow…');
const flows = ['welcome', 'abandoned_cart', 'post_purchase'];
for (const flow of flows) {
  try {
    await mlPost('/groups', { name: `gym-store-${flow}` });
    console.log(`[emails] ✅ MailerLite group created: gym-store-${flow}`);
  } catch (err) {
    console.warn(`[emails] ⚠️  Group creation failed (may already exist): ${err.message}`);
  }
}

console.log('\n╔══════════════════════════════════════════════════════════════╗');
console.log('║          NEXT STEPS — Email Setup                           ║');
console.log('╚══════════════════════════════════════════════════════════════╝');
console.log('1. Review all templates in email-templates/');
console.log('2. In MailerLite dashboard → Automations → Create each flow');
console.log('3. Verify double opt-in is enabled (Audience → Forms → Settings)');
console.log('4. Verify unsubscribe link is present in all emails');
console.log('5. Set up cookie consent banner on Shopify store');
console.log('6. Add data processing section to Privacy Policy\n');
