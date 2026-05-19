# Grand Café Brinkmann — Developer Guide

## Stack
- **Next.js 16** (App Router), **TypeScript**, **Tailwind CSS v4**, **Framer Motion**
- Deployed to **Vercel**

## Design System

### Colors (defined in `app/globals.css` via `@theme inline`)
| Token | Value | Use |
|-------|-------|-----|
| `#120e0a` | Near-black warm base | Page background |
| `#1c1610` | Surface | Card/section backgrounds |
| `#251e16` | Surface 2 | Elevated surfaces |
| `#c9a84c` | Antique gold | Primary accent, CTAs |
| `#e8c96a` | Gold light | Hover state |
| `#f5f0e8` | Cream | Primary text |
| `#9e9282` | Muted | Secondary text |
| `#2e2620` | Border | Dividers |
| `#9e5a3c` | Terracotta | Warm accent |

### Typography
- **Display:** `Playfair Display` — loaded via `next/font/google`, CSS var `--font-playfair`
- **Body:** `Inter` — loaded via `next/font/google`, CSS var `--font-inter`
- Apply with: `font-[var(--font-playfair)]` / `font-[var(--font-inter)]` in className

### Spacing
- Section padding: `py-24 md:py-32`
- Content width: `max-w-6xl mx-auto px-6`
- Border radius: `rounded-sm` only — never larger

### Animations (Framer Motion)
- All scroll sections: `initial={{ opacity: 0, y: 30 }}` + `whileInView={{ opacity: 1, y: 0 }}`
- Always use `viewport={{ once: true, margin: "-80px" }}`
- Card hover: `whileHover={{ scale: 1.02 }}` with `transition={{ duration: 0.25 }}`
- No spinning, no bouncing, no jarring transitions

## Folder Structure
```
app/
  layout.tsx          — root layout, fonts, global metadata
  page.tsx            — homepage (assembles 7 sections)
  menu/page.tsx
  zaalverhuur/page.tsx
  reserveren/page.tsx
  contact/page.tsx
components/
  layout/
    Navbar.tsx        — sticky, scroll-aware, mobile drawer
    Footer.tsx        — 3-col, social icons
  ui/
    Button.tsx        — gold / ghost / terracotta variants
    SectionHeader.tsx — eyebrow + h2 + subtitle
    Divider.tsx       — gold dot with lines
  sections/           — one file per homepage section
lib/
  constants.ts        — BUSINESS, HOURS, NAV_LINKS, IMAGES
public/images/        — local image assets (if any)
```

## Adding a New Page
1. Create `app/<slug>/page.tsx`
2. Export `metadata` with unique `title` and `description`
3. Add route to `NAV_LINKS` in `lib/constants.ts`
4. Use `py-24 md:py-32` section padding, `max-w-6xl mx-auto px-6` container
5. All images via `next/image` with explicit `width`, `height`, `alt`

## Adding a New Section
1. Create `components/sections/YourSection.tsx`
2. Add `"use client"` if using Framer Motion
3. Wrap animated elements in Framer `motion.*` with `whileInView` + `once: true`
4. Import and add to `app/page.tsx`

## Images
- All images via `next/image` — no `<img>` tags
- Unsplash URLs are in `lib/constants.ts` under `IMAGES`
- Above-the-fold: `priority={true}`
- Always provide `alt`, `width`/`height` or `fill` + `sizes`
- Remote patterns configured in `next.config.ts`

## Forms
All forms use `action="mailto:..."` with `method="get"`. To upgrade to a real backend, replace with a server action or API route and keep the same field names.

## Hard Rules
- No placeholder images, no lorem ipsum
- Dark warm design only — no white/light theme
- No shadcn, MUI, or external UI libraries
- No TypeScript `any`
- No emoji in UI
- No border-radius larger than `rounded-md`
- No cookie banners or GDPR popups
