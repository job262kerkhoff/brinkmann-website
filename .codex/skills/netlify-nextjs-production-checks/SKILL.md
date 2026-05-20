---
name: netlify-nextjs-production-checks
description: "Verify and harden production deployment for Next.js hospitality and local business websites on Netlify. Use when checking build scripts, Netlify configuration, environment variables, forms, redirects, image optimization, route prerendering, metadata, robots, sitemap, production runtime behavior, deployment docs, and launch readiness."
---

# Netlify Next.js Production Checks

## Goal

Prevent launch-day surprises for local business sites where booking, phone, menu, SEO, and contact reliability directly affect revenue.

## Workflow

1. Read `package.json`, `next.config.*`, Netlify config, environment examples, route files, forms, robots, sitemap, and project docs.
2. Run a production build with the platform-compatible command.
3. Start the production build locally if possible and inspect core routes.
4. Verify forms and required env vars are documented and fail gracefully.
5. Check Netlify-specific needs: plugin support, redirects, headers, image behavior, and build output.
6. Compare docs against implementation; fix stale Vercel/mailto/Formspree mismatches.

## Netlify Checks

- `netlify.toml` exists when the project depends on Netlify-specific behavior.
- Build command and publish/output settings match Next.js and Netlify adapter expectations.
- Environment variables are listed in `.env.local.example`.
- Forms use a real backend path or intentional third-party service.
- Redirects preserve canonical domain and important legacy URLs.
- Production page source includes metadata, schema, sitemap, and robots.

## Output

Return a launch-readiness list: blockers, warnings, nice-to-haves, and exact verification commands. Do not mutate deployment settings blindly if the target platform is uncertain; call out the uncertainty.
