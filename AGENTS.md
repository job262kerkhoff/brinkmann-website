<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project-Local Hospitality Skills

Reusable agency workflow skills live in `.codex/skills/`.

Use them explicitly with prompts such as:

- `Use $premium-hospitality-ui-ux-audit to audit the homepage.`
- `Use $reservation-conversion-optimization to improve the booking flow.`
- `Use $netlify-nextjs-production-checks before launch.`

Start with `.codex/skills/hospitality-agency-workflow.yaml` when choosing an audit or implementation order for future hospitality projects.
