---
name: hospitality-component-architecture
description: "Audit and refactor component architecture for premium hospitality Next.js websites. Use when improving reusable sections, layout components, UI primitives, constants, form components, design tokens, animation wrappers, route composition, maintainability, type safety, and future template reuse without erasing the existing brand or rewriting working code."
---

# Hospitality Component Architecture

## Principle

Create reusable agency components only where they reduce real repetition or protect quality. Do not abstract away the specific hospitality story of a venue.

## Workflow

1. Map routes, layout, shared components, constants, forms, sections, and styling tokens.
2. Identify duplication by behavior: buttons, section headers, forms, CTA bands, image panels, page heroes, menu items.
3. Separate reusable primitives from venue-specific content.
4. Preserve current behavior before refactoring; change one ownership area at a time.
5. Keep TypeScript types explicit and simple.
6. Verify build and at least one representative route after refactors.

## Recommended Boundaries

- `components/ui`: small primitives with variants and accessibility support.
- `components/layout`: nav, footer, page chrome.
- `components/sections`: branded page sections with content props only when reuse is real.
- `components/forms`: booking, contact, event inquiry; share field styles through a helper module when duplication grows.
- `lib/constants`: business facts, navigation, images, hours; no large copy blocks if it makes pages hard to read.

## Refactor Rules

- Keep visual output stable unless the user requested design improvement.
- Avoid creating a generic page-builder abstraction too early.
- Avoid moving everything into config; hospitality pages need editorial composition.
- Prefer server components for static sections; isolate client code for animation/forms/nav.
- Keep motion progressive-enhancement safe.

## Output

Present a dependency map, risks, and a scoped refactor plan. When editing, include changed files and why each abstraction earns its place.
