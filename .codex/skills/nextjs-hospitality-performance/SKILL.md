---
name: nextjs-hospitality-performance
description: "Audit and optimize perceived and technical performance for Next.js hospitality websites. Use when reviewing Core Web Vitals, LCP hero images, client component boundaries, Framer Motion usage, font loading, Tailwind output, image sizes, route static generation, bundle weight, maps, third-party scripts, build output, and mobile speed for restaurants, cafes, hotels, venues, and local businesses."
---

# Next.js Hospitality Performance

## Principle

Performance supports atmosphere. The site should feel immediate, cinematic, and trustworthy, especially on mobile networks near the moment of booking.

## Workflow

1. Run production build and inspect route output.
2. Identify LCP candidates: usually hero image and hero heading.
3. Review client component boundaries; move static sections server-side where practical.
4. Audit images for priority, sizes, dimensions, broken remotes, and excessive bytes.
5. Review font loading and text visibility.
6. Check maps, forms, analytics, and third-party embeds for lazy loading and fallback text.
7. Browser-test first viewport and key mobile routes.

## Next.js Checks

- Static pages remain static when possible.
- `next/image` uses correct `priority` and `sizes`.
- Important text is visible before animation hydration.
- Framer Motion is not imported into every static section without need.
- Google Maps or external embeds load lazily and do not block primary content.
- Remote image configuration is intentional and minimal.
- Build output has no warnings that affect launch reliability.

## Hospitality Perceived-Speed Checks

- Hero image loads crisply without hiding text.
- Menu page renders crawlable text quickly.
- Reservation form is usable without waiting for nonessential imagery.
- Footer/contact details are reachable even if embeds fail.

## Output

Separate quick wins from structural improvements. Include commands run, route output observations, and changed files when edits are made.
