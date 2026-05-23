/**
 * Module 4 — Weekly Content Idea Generator
 * Reads approved concepts from SQLite and generates 7 days of content briefs.
 * Output: /content/week-[YYYY-MM-DD].md
 *
 * Usage: node content-ideas.js
 */

import 'dotenv/config';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { getDb } from './lib/db.js';
import { callClaude } from './lib/claude.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, 'content');
mkdirSync(OUT_DIR, { recursive: true });

const db = getDb();
const approved = db.prepare("SELECT phrase, angle FROM design_concepts WHERE status='approved' ORDER BY RANDOM() LIMIT 10").all();

if (approved.length === 0) {
  console.error('\n❌ No approved concepts found. Approve concepts first.\n');
  process.exit(1);
}

const phrases = approved.map(c => `"${c.phrase}" (${c.angle})`).join('\n');

const today = new Date().toISOString().split('T')[0];

console.log(`\n[content] Generating 7-day content plan for week of ${today}…`);

const raw = await callClaude({
  system: `You are a social media strategist for a gym humor apparel brand.
Target platforms: TikTok and Instagram Reels.
Target audience: people who train seriously but don't take themselves too seriously.
Content style: dark humor, relatable gym struggle, raw honesty — NOT motivational quotes.
You are creating briefs — the human will film and post the actual content.`,
  user: `Create a 7-day content plan using these approved apparel phrases as inspiration:

${phrases}

For each day output:
- Day number (1-7)
- Product/phrase anchor (which phrase inspired this)
- TikTok hook: exact first 3 seconds of what you say or show (this is the most important part)
- Reel concept: what happens in the video (10 seconds max description)
- Static post idea: one image concept with caption

Rules:
- Day 1: highest-energy hook possible — make someone stop scrolling
- Mix product-featuring days with non-product gym humor days (ratio 2:5)
- No talking-head motivational content
- Hooks must create tension or pattern interrupt immediately
- Output as clean markdown`,
  maxTokens: 3000,
});

const filename = `week-${today}.md`;
const content = `# Content Plan — Week of ${today}\n\nGenerated from ${approved.length} approved concepts.\n\n---\n\n${raw}\n\n---\n\n> These are briefs — you create and post the actual content.\n> Aim for 5–10 posts per week. Consistency beats perfection.\n`;

writeFileSync(join(OUT_DIR, filename), content, 'utf8');
console.log(`[content] ✅ Saved to content/${filename}\n`);
