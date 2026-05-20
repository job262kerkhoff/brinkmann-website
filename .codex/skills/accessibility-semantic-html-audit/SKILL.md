---
name: accessibility-semantic-html-audit
description: "Audit and improve accessibility and semantic HTML for hospitality and local business websites. Use when checking landmarks, headings, links, buttons, forms, labels, focus states, color contrast, alt text, reduced motion, keyboard navigation, maps, menus, reservation flows, and screen-reader clarity in Next.js or React projects."
---

# Accessibility & Semantic HTML Audit

## Principle

Accessibility is hospitality online. Guests should be able to reserve, call, inspect the menu, find hours, and contact the venue without relying on perfect vision, mouse use, fast JavaScript, or animations.

## Workflow

1. Review page semantics: `header`, `nav`, `main`, `section`, `footer`, headings, lists, forms.
2. Check interactive elements: links navigate, buttons act, labels are explicit, controls expose state.
3. Test keyboard paths for nav, mobile drawer, forms, CTA links, and map/contact alternatives.
4. Review image alt text, decorative imagery, icon labels, and map iframe titles.
5. Check reduced motion and hydration fallbacks for animated content.
6. Verify contrast against the actual palette, especially muted text on dark backgrounds and gold on dark surfaces.

## Hospitality-Specific Checks

- Phone and email links are semantic and discoverable.
- Menu content is real text, not image-only.
- Reservation forms have labels, required state, helpful error text, and confirmation state.
- Mobile menu button has `aria-expanded` and an accurate label.
- Maps are supported by visible written address and phone details.
- Opening hours are readable and not only embedded in an image or map.

## Output

Prioritize issues that block booking, calling, reading the menu, or finding the venue. Include exact code locations and minimal fixes.
