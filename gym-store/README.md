# Gym Humor POD Store

A Print-on-Demand ecommerce store for gym humor apparel. Printify → Shopify.

> ⚠️ **KvK registration required before first sale.**
> Register at kvk.nl — takes ~30 min, costs ~€80.
> Operating without registration creates tax liability from day one.

---

## Quick Start

```bash
cp .env.example .env
# Fill in all API keys in .env
```

## Module Order (do not skip steps)

### Phase 0 — Research (manual, before any code)
1. Complete `research/competitive-scan.md` — 30 min on Etsy/Amazon/TikTok/Redbubble
2. Complete `research/content-plan.md` — answer honestly before proceeding

### Module 1 — Concept Research
```bash
# Read the manual step instructions first:
npm run research

# Then paste Reddit content into research/reddit-input.txt and run again:
npm run research

# Start approval UI:
npm run server
# Open http://localhost:3000 — approve at least 15 concepts before Module 2
```

### Module 2 — Design Briefs
```bash
# In the UI at http://localhost:3000 → click "Generate Briefs"
# Execute designs in Canva/Figma, save to designs/ready/[concept_id]_black.png

# Review designs:
npm run review
# Open http://localhost:3002 — approve at least 5 designs before Module 3
```

### Module 3 — Printify + Shopify Sync
```bash
# Generate legal pages first (review before publishing):
npm run legal

# Create draft products (interactive — select provider, pricing tier):
npm run sync

# Dry run to preview without API calls:
npm run sync:dry

# Only publish AFTER completing EU Legal Checklist:
npm run publish
```

### Module 4 — Email & Content
```bash
# Generate email templates + create MailerLite groups:
npm run emails

# Generate weekly content plan:
npm run content
```

### Module 5 — Dashboard
```bash
npm run dashboard
# Open http://localhost:3001
```

---

## EU Legal Checklist (hard gate before going live)

- [ ] KvK registration complete (~€80, kvk.nl)
- [ ] VAT number obtained OR confirmed under €10,000 OSS threshold
- [ ] Privacy Policy reviewed by human, live on store
- [ ] Terms of Service reviewed by human, live on store
- [ ] Return Policy live (14-day EU consumer right — mandatory)
- [ ] Cookie consent banner active
- [ ] All prices displayed including VAT
- [ ] Business address on store (required by Dutch law)
- [ ] Moneybird or similar accounting software set up
- [ ] Physical samples ordered and approved before publishing

---

## Budget Allocation (€500 total)

| Item | Cost | When |
|---|---|---|
| KvK registration | €80 | Before first sale |
| Shopify Basic | €32/month | Month 1 |
| Domain (.nl or .com) | €12/year | Setup |
| Product samples (2 providers × 3 designs) | €60–90 | After Module 3 |
| Moneybird accounting | €12/month | Month 1 |
| Emergency buffer | ~€260 | Do not touch |

**Do NOT spend on:** paid ads, Shopify paid apps, Midjourney, Klaviyo.

---

## Environment Variables

See `.env.example` for all required variables.

| Variable | Description |
|---|---|
| `SHOPIFY_SHOP_URL` | your-store.myshopify.com |
| `SHOPIFY_ACCESS_TOKEN` | Admin API access token |
| `PRINTIFY_API_KEY` | Printify personal access token |
| `ANTHROPIC_API_KEY` | Anthropic API key |
| `MAILERLITE_API_KEY` | MailerLite API key |

---

## Realistic Timeline

| Month | What to expect |
|---|---|
| 1–2 | Build + content production. Zero or near-zero sales. Normal. |
| 3–4 | Algorithm picks up organic content if posting consistently. |
| 5–6 | First meaningful sales window if content resonates. |

Most likely 6-month outcomes: 60% chance of 0–10 sales, 25% chance of 10–50.
This is a long game.
