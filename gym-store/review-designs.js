/**
 * Module 2 — Design Review Tool
 * Opens a browser preview of each PNG design at print size.
 * Approve / Reject before anything goes to Printify.
 * Usage: node review-designs.js
 */

import 'dotenv/config';
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join, dirname, basename } from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import { getDb } from './lib/db.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const READY_DIR = join(__dirname, 'designs', 'ready');

const app = express();
app.use(express.json());

// Serve design files statically
app.use('/design-files', express.static(READY_DIR));

app.get('/', (req, res) => {
  const db = getDb();

  // Discover PNG files in designs/ready/
  const pngs = existsSync(READY_DIR)
    ? readdirSync(READY_DIR).filter(f => f.endsWith('.png'))
    : [];

  // Match filenames to concepts: [concept_id]_black.png / [concept_id]_white.png
  const byConceptId = {};
  for (const file of pngs) {
    const m = file.match(/^(\d+)_(black|white)\.png$/);
    if (!m) continue;
    const [, id, variant] = m;
    if (!byConceptId[id]) byConceptId[id] = {};
    byConceptId[id][variant] = file;
  }

  const conceptIds = Object.keys(byConceptId);
  const concepts = conceptIds.length > 0
    ? db.prepare(`SELECT * FROM design_concepts WHERE id IN (${conceptIds.join(',')}) AND status='approved'`).all()
    : [];

  const approved = db.prepare("SELECT COUNT(*) as n FROM design_briefs WHERE status='approved'").get();

  res.send(/* html */`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><title>Design Review — Gym Store</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, sans-serif; background: #0f0f0f; color: #e8e8e8; padding: 24px; }
    h1 { color: #f5c842; margin-bottom: 8px; }
    .gate { padding: 12px 20px; border-radius: 6px; margin-bottom: 24px; font-weight: 600; }
    .gate.ok { background: #1a3a1a; border: 1px solid #2d6a2d; color: #6fcf6f; }
    .gate.warn { background: #3a2a0a; border: 1px solid #8a6a0a; color: #f5c842; }
    .design { background: #1a1a1a; border: 1px solid #2e2e2e; border-radius: 8px;
              margin-bottom: 32px; padding: 20px; }
    .phrase { font-size: 1.3rem; font-weight: 700; color: #fff; margin-bottom: 14px; }
    .previews { display: flex; gap: 24px; flex-wrap: wrap; margin-bottom: 16px; }
    .preview { text-align: center; }
    .preview p { font-size: 0.8rem; color: #888; margin-top: 6px; }
    .shirt-mock { width: 280px; height: 280px; border-radius: 6px; position: relative;
                  display: flex; align-items: center; justify-content: center; }
    .shirt-mock.black { background: #111; border: 1px solid #333; }
    .shirt-mock.white { background: #f0f0f0; border: 1px solid #ddd; }
    .shirt-mock img { max-width: 180px; max-height: 180px; object-fit: contain; }
    .no-file { color: #555; font-size: 0.85rem; }
    .actions { display: flex; gap: 10px; }
    .btn { padding: 9px 22px; border: none; border-radius: 4px; cursor: pointer;
           font-weight: 600; font-size: 0.9rem; }
    .btn-approve { background: #2d6a2d; color: #fff; }
    .btn-reject  { background: #6a1a1a; color: #fff; }
    .status-badge { font-size: 0.8rem; padding: 3px 10px; border-radius: 12px; font-weight: 600; margin-left: 12px; }
    .sb-approved { background: #2d6a2d; color: #fff; }
    .sb-pending  { background: #333; color: #aaa; }
    .empty { color: #666; margin-top: 24px; }
    .instructions { background: #1a1a2a; border: 1px solid #2a2a4a; border-radius: 8px;
                    padding: 20px; margin-bottom: 24px; }
    .instructions h2 { color: #8ab4ff; margin-bottom: 10px; }
    .instructions code { background: #111; padding: 2px 6px; border-radius: 3px; color: #8ab4ff; }
    .instructions ol { padding-left: 20px; line-height: 2; }
  </style>
</head>
<body>
  <h1>Design Review</h1>

  <div class="gate ${approved.n >= 5 ? 'ok' : 'warn'}">
    ${approved.n >= 5
      ? `✅ Gate passed: ${approved.n} designs approved — ready for Module 3`
      : `⚠️  Design gate: ${approved.n}/5 designs approved. Need at least 5 before Printify sync.`}
  </div>

  <div class="instructions">
    <h2>How to add designs</h2>
    <ol>
      <li>Execute each approved brief in Canva (free) or Figma</li>
      <li>Export as PNG: minimum 4500 × 5400 px, transparent background</li>
      <li>Save to: <code>designs/ready/[concept_id]_black.png</code> and <code>[concept_id]_white.png</code></li>
      <li>Refresh this page — designs appear automatically</li>
    </ol>
  </div>

  ${concepts.length === 0
    ? '<p class="empty">No design files found in designs/ready/. Add PNGs named [concept_id]_black.png and [concept_id]_white.png.</p>'
    : concepts.map(c => {
        const files = byConceptId[String(c.id)] || {};
        return `
  <div class="design" id="d${c.id}">
    <div style="display:flex;align-items:center;margin-bottom:14px">
      <div class="phrase">"${escHtml(c.phrase)}"</div>
      <span id="sb-${c.id}" class="status-badge sb-pending">pending review</span>
    </div>
    <div class="previews">
      <div class="preview">
        <div class="shirt-mock black">
          ${files.black
            ? `<img src="/design-files/${files.black}" alt="black variant">`
            : '<span class="no-file">No black.png yet</span>'}
        </div>
        <p>Black shirt — white text</p>
      </div>
      <div class="preview">
        <div class="shirt-mock white">
          ${files.white
            ? `<img src="/design-files/${files.white}" alt="white variant">`
            : '<span class="no-file">No white.png yet</span>'}
        </div>
        <p>White shirt — black text</p>
      </div>
    </div>
    <div class="actions">
      <button class="btn btn-approve" onclick="act(${c.id},'approve')">✓ Approve design</button>
      <button class="btn btn-reject"  onclick="act(${c.id},'reject')">✗ Reject</button>
    </div>
  </div>`;
      }).join('')}

  <script>
    async function act(id, action) {
      const res = await fetch('/api/design/' + id, {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ action })
      });
      if (res.ok) {
        const sb = document.getElementById('sb-' + id);
        sb.textContent = action === 'approve' ? 'approved' : 'rejected';
        sb.className = 'status-badge ' + (action === 'approve' ? 'sb-approved' : '');
      }
    }
  </script>
</body>
</html>`);
});

app.post('/api/design/:conceptId', (req, res) => {
  const { action } = req.body;
  const conceptId = Number(req.params.conceptId);
  const db = getDb();
  if (!['approve', 'reject'].includes(action)) return res.status(400).json({ error: 'bad action' });
  db.prepare("UPDATE design_briefs SET status=? WHERE concept_id=?")
    .run(action === 'approve' ? 'approved' : 'rejected', conceptId);
  res.json({ ok: true });
});

function escHtml(str) {
  return String(str ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

const PORT = parseInt(process.env.PORT || '3000') + 1;
app.listen(PORT, () => {
  console.log(`\n[review-designs] Design review running at http://localhost:${PORT}\n`);
});
