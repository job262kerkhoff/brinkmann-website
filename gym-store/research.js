#!/usr/bin/env node
/**
 * Module 1 — Niche Research Tool
 *
 * Watches /research/reddit-input.txt for content pasted from Reddit.
 * When the file exists and has content, sends it to Claude for concept analysis.
 * Saves approved concepts to SQLite. Approval happens in the UI at localhost:3000.
 *
 * Usage:
 *   node research.js          — analyse reddit-input.txt once and exit
 *   node research.js --watch  — watch for file changes and re-analyse on each save
 */

import 'dotenv/config';
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { watch } from 'chokidar';
import { getDb } from './lib/db.js';
import { callClaude, parseJson } from './lib/claude.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const INPUT_PATH = join(__dirname, 'research', 'reddit-input.txt');

const SYSTEM_PROMPT = `You are a POD product strategist specializing in gym culture apparel.
Analyze the following content collected from gym communities on Reddit.
Identify:
- Recurring phrases or inside jokes that could work on apparel
- Frustrations or relatable experiences that would resonate on a t-shirt
- Humor angles that feel authentic to serious gym-goers, not outsiders
- Gaps — things people complain about that no shirt brand addresses yet

Rules:
- Avoid anything that already appears on Etsy/Amazon gym shirts
- Prioritize community-specific language over generic gym phrases
- Dark humor and self-deprecation over motivation and hype
- Return ONLY concepts with confidence 7 or above
- Maximum 25 concepts per run

Output ONLY a JSON array. Each item must match this exact shape:
{
  "phrase": "the exact text for the design",
  "angle": "humor | identity | frustration | pride",
  "confidence": <integer 1-10>,
  "reasoning": "why this feels fresh and community-authentic"
}`;

async function analyse(content) {
  console.log(`\n[research] Sending ${content.length} chars to Claude for analysis…`);
  const raw = await callClaude({
    system: SYSTEM_PROMPT,
    user: `Here is the Reddit content to analyse:\n\n${content}`,
    maxTokens: 4096,
  });

  let concepts;
  try {
    concepts = parseJson(raw);
    if (!Array.isArray(concepts)) throw new Error('Response is not a JSON array');
  } catch (err) {
    console.error('[research] Failed to parse Claude response:', err.message);
    console.error('[research] Raw response:\n', raw.slice(0, 500));
    process.exit(1);
  }

  const db = getDb();
  const insert = db.prepare(`
    INSERT INTO design_concepts (phrase, angle, confidence, reasoning)
    VALUES (@phrase, @angle, @confidence, @reasoning)
  `);

  let inserted = 0;
  for (const c of concepts) {
    if (typeof c.phrase !== 'string' || typeof c.confidence !== 'number') {
      console.warn('[research] Skipping malformed concept:', c);
      continue;
    }
    insert.run({
      phrase: c.phrase.trim(),
      angle: c.angle || 'unknown',
      confidence: Math.min(10, Math.max(1, Math.round(c.confidence))),
      reasoning: c.reasoning || '',
    });
    inserted++;
  }

  console.log(`[research] Saved ${inserted} concept(s) to database.`);
  console.log(`[research] Open http://localhost:3000 to review and approve.\n`);

  const total = db.prepare('SELECT COUNT(*) as n FROM design_concepts WHERE status="approved"').get();
  if (total.n < 15) {
    console.log(`⚠️  Approval gate: ${total.n}/15 concepts approved. Need 15 before Module 2.`);
  } else {
    console.log(`✅ Approval gate passed: ${total.n} concepts approved.`);
  }
}

async function run() {
  if (!existsSync(INPUT_PATH)) {
    printManualInstructions();
    process.exit(0);
  }

  const content = readFileSync(INPUT_PATH, 'utf8').trim();
  if (content.length < 100) {
    console.error('[research] reddit-input.txt is too short (< 100 chars). Add more content.');
    printManualInstructions();
    process.exit(1);
  }

  await analyse(content);
}

function printManualInstructions() {
  console.log(`
╔══════════════════════════════════════════════════════════════════╗
║                    MANUAL RESEARCH STEP                         ║
╚══════════════════════════════════════════════════════════════════╝

Spend 60 minutes reading these subreddits:
  r/gym, r/powerlifting, r/bodybuilding, r/xxfitness, r/lifting, r/gymmemes

Copy and paste into:
  gym-store/research/reddit-input.txt

What to collect:
  • Post titles that got 500+ upvotes
  • Top comments that made you laugh or nod
  • Recurring complaints or phrases you see repeatedly
  • Inside jokes that non-gym people would not understand

Aim for 50–80 pieces of content. Quality over quantity.

When done, run:
  node research.js

The script will send your input to Claude and save design concepts
to the database. Open http://localhost:3000 to approve/reject them.
`);
}

const isWatch = process.argv.includes('--watch');

if (isWatch) {
  printManualInstructions();
  console.log('[research] Watching for changes to research/reddit-input.txt…\n');
  const watcher = watch(INPUT_PATH, { persistent: true, ignoreInitial: false });
  watcher.on('add', run).on('change', run);
} else {
  run().catch(err => { console.error(err); process.exit(1); });
}
