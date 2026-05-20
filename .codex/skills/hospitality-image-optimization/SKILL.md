---
name: hospitality-image-optimization
description: "Audit and optimize image strategy for premium hospitality and local business websites. Use when reviewing Next.js Image usage, responsive sizes, priority loading, local versus remote assets, broken images, crops, alt text, compression, AVIF/WebP, hero images, galleries, menu photography, event spaces, LCP, and visual authenticity."
---

# Hospitality Image Optimization

## Principle

Hospitality imagery sells trust before copy does. Prefer real local photography over generic stock. Every important image should reveal a useful venue, food, terrace, room, staff, or location detail.

## Workflow

1. Inventory images from constants, public assets, page code, and browser network/runtime checks.
2. Verify every image loads in production mode; remove broken remote dependencies.
3. Check `next/image` usage: `priority` only for true first-viewport images, accurate `sizes`, meaningful `alt`.
4. Review crops at mobile and desktop. Adjust object-position or choose alternate images when the focal point is lost.
5. Recommend local optimized assets for hero, menu, terrace, event, and contact trust moments.
6. Keep image treatment consistent with the brand: warm, cinematic, not over-filtered.

## Technical Checklist

- No unconfigured remote hostnames.
- No generic Unsplash fallback in production unless explicitly accepted.
- `fill` images have stable parent aspect ratio or height.
- Above-the-fold hero uses `priority` and clear `sizes`.
- Long pages avoid loading unnecessary large images early.
- Alt text describes the real hospitality subject, not decorative mood.

## Output

Group findings into authenticity, loading reliability, responsive crop, and performance. When editing, replace remote placeholders with local assets already present before adding new dependencies.
