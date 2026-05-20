---
name: local-hospitality-seo-audit
description: "Audit and optimize local SEO for hospitality and local business websites, especially restaurants, cafes, bars, hotels, venues, terraces, private dining, and event spaces. Use when reviewing metadata, schema.org structured data, sitemap, robots, headings, location signals, menu SEO, image alt text, local intent pages, Open Graph, canonical URLs, and search snippets."
---

# Local Hospitality SEO Audit

## Goal

Make the site understandable to guests and search engines as a real local venue with a clear place, offer, cuisine/service, opening hours, contact paths, and booking intent.

## Workflow

1. Read `app/layout.tsx`, route metadata, `robots.ts`, `sitemap.ts`, constants, and public image names.
2. Check every route has unique title and description matching search intent.
3. Verify local signals: venue name, address, city, phone, opening hours, cuisine/service, reservation action.
4. Validate structured data for Restaurant, LocalBusiness, EventVenue, Menu, or FAQ only when appropriate.
5. Review heading hierarchy and whether page copy naturally supports local queries.
6. Check Open Graph image, locale, canonical base URL, sitemap lastModified stability, and robots sitemap URL.

## Hospitality SEO Checks

- Home targets brand plus broad local intent.
- Menu page targets restaurant/cafe menu intent and includes crawlable menu text.
- Reservation page targets booking intent and includes phone fallback.
- Event/private dining pages include capacity, occasions, venue location, and inquiry CTA.
- Contact page includes address, phone, email, map, hours, and parking/transit notes if available.

## Red Flags

- Mojibake or broken accented characters in metadata.
- Placeholder social URLs or stale deployment domains.
- `new Date()` used for every sitemap entry without content reason.
- Generic stock alt text.
- Structured data price/cuisine/hours not matching visible content.

## Output

Prioritize search defects that affect trust, crawling, local pack relevance, and conversion snippets. Include exact files to edit.
