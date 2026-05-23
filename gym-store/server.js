/**
 * Module 1 — Concept Approval UI
 * Module 2 — Design Brief review
 * Runs on localhost:3000
 */

import 'dotenv/config';
import express from 'express';
import { getDb } from './lib/db.js';
import { callClaude, parseJson } from './lib/claude.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Module 1: Concept approval ──────────────────────────────────────────────

app.get('/', (req, res) => {
  const db = getDb();
  const concepts = db.prepare('SELECT * FROM design_concepts ORDER BY confidence DESC, created_at ASC').all();
  const stats = {
    total: concepts.length,
    approved: concepts.filter(c => c.status === 'approved').length,
    rejected: concepts.filter(c => c.status === 'rejected').length,
    pending: concepts.filter(c => c.status === 'pending').length,
  };

  const gateReached = stats.approved >= 15;

  res.send(/* html */`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Concept Approval — Gym Store</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, sans-serif; background: #0f0f0f; color: #e8e8e8; padding: 24px; }
    h1 { color: #f5c842; margin-bottom: 8px; }
    .stats { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
    .stat { background: #1a1a1a; border-radius: 6px; padding: 12px 20px; text-align: center; }
    .stat-val { font-size: 2rem; font-weight: 700; color: #f5c842; }
    .stat-lbl { font-size: 0.8rem; color: #888; text-transform: uppercase; }
    .gate { padding: 12px 20px; border-radius: 6px; margin-bottom: 24px; font-weight: 600; }
    .gate.ok { background: #1a3a1a; border: 1px solid #2d6a2d; color: #6fcf6f; }
    .gate.warn { background: #3a2a0a; border: 1px solid #8a6a0a; color: #f5c842; }
    .concept { background: #1a1a1a; border: 1px solid #2e2e2e; border-radius: 8px;
               margin-bottom: 16px; padding: 20px; }
    .concept.approved { border-color: #2d6a2d; }
    .concept.rejected { border-color: #6a1a1a; opacity: 0.5; }
    .phrase { font-size: 1.3rem; font-weight: 700; color: #fff; margin-bottom: 6px; }
    .meta { font-size: 0.8rem; color: #888; margin-bottom: 8px; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;
             font-weight: 600; margin-right: 6px; }
    .badge-humor    { background: #2a1a3a; color: #b98aff; }
    .badge-identity { background: #1a2a3a; color: #6ab8ff; }
    .badge-frustration { background: #3a1a1a; color: #ff8a8a; }
    .badge-pride    { background: #1a3a1a; color: #6fff6f; }
    .badge-unknown  { background: #2a2a2a; color: #999; }
    .conf { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem;
            font-weight: 700; background: #2a2000; color: #f5c842; }
    .reasoning { font-size: 0.9rem; color: #aaa; margin-bottom: 12px; line-height: 1.5; }
    .edit-phrase { width: 100%; padding: 8px; background: #111; color: #fff;
                   border: 1px solid #444; border-radius: 4px; font-size: 1rem;
                   margin-bottom: 10px; }
    .actions { display: flex; gap: 10px; flex-wrap: wrap; }
    .btn { padding: 8px 20px; border: none; border-radius: 4px; cursor: pointer;
           font-weight: 600; font-size: 0.9rem; }
    .btn-approve { background: #2d6a2d; color: #fff; }
    .btn-reject  { background: #6a1a1a; color: #fff; }
    .btn-edit    { background: #2a3a4a; color: #fff; }
    .btn-brief   { background: #4a3a0a; color: #f5c842; }
    .status-badge { font-size: 0.8rem; padding: 3px 10px; border-radius: 12px; font-weight: 600; }
    .sb-approved { background: #2d6a2d; color: #fff; }
    .sb-rejected { background: #6a1a1a; color: #fff; }
    .sb-pending  { background: #333; color: #aaa; }
    nav { margin-bottom: 24px; }
    nav a { color: #f5c842; text-decoration: none; margin-right: 20px; }
    nav a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <h1>Gym Store — Concept Approval</h1>
  <nav>
    <a href="/">Concepts</a>
    <a href="/briefs">Design Briefs</a>
    <a href="/products">Products</a>
  </nav>

  <div class="stats">
    <div class="stat"><div class="stat-val">${stats.total}</div><div class="stat-lbl">Total</div></div>
    <div class="stat"><div class="stat-val">${stats.approved}</div><div class="stat-lbl">Approved</div></div>
    <div class="stat"><div class="stat-val">${stats.rejected}</div><div class="stat-lbl">Rejected</div></div>
    <div class="stat"><div class="stat-val">${stats.pending}</div><div class="stat-lbl">Pending</div></div>
  </div>

  <div class="gate ${gateReached ? 'ok' : 'warn'}">
    ${gateReached
      ? `✅ Gate passed: ${stats.approved} concepts approved — ready for Module 2`
      : `⚠️  Approval gate: ${stats.approved}/15 approved. Need ${15 - stats.approved} more before Module 2.`}
  </div>

  ${concepts.map(c => `
  <div class="concept ${c.status}" id="c${c.id}">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
      <div class="phrase">"${escHtml(c.phrase)}"</div>
      <span class="status-badge sb-${c.status}">${c.status}</span>
    </div>
    <div class="meta">
      <span class="badge badge-${c.angle}">${c.angle}</span>
      <span class="conf">Confidence: ${c.confidence}/10</span>
    </div>
    <div class="reasoning">${escHtml(c.reasoning)}</div>
    <form onsubmit="return save(event, ${c.id})">
      <input class="edit-phrase" name="phrase" value="${escAttr(c.phrase)}" placeholder="Edit phrase…">
      <div class="actions">
        <button type="submit" name="action" value="approve" class="btn btn-approve">✓ Approve</button>
        <button type="submit" name="action" value="reject"  class="btn btn-reject">✗ Reject</button>
        <button type="submit" name="action" value="edit"    class="btn btn-edit">Save edit</button>
      </div>
    </form>
  </div>`).join('')}

  <script>
    async function save(e, id) {
      e.preventDefault();
      const form = e.target;
      const data = { action: e.submitter.value, phrase: form.phrase.value };
      const res = await fetch('/api/concept/' + id, {
        method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
      });
      if (res.ok) location.reload();
      else alert('Save failed');
      return false;
    }
  </script>
</body>
</html>`);
});

app.post('/api/concept/:id', (req, res) => {
  const { action, phrase } = req.body;
  const id = Number(req.params.id);
  const db = getDb();

  if (action === 'approve' || action === 'reject') {
    if (phrase && phrase.trim()) {
      db.prepare('UPDATE design_concepts SET phrase=?, status=? WHERE id=?')
        .run(phrase.trim(), action === 'approve' ? 'approved' : 'rejected', id);
    } else {
      db.prepare('UPDATE design_concepts SET status=? WHERE id=?')
        .run(action === 'approve' ? 'approved' : 'rejected', id);
    }
  } else if (action === 'edit') {
    if (!phrase || !phrase.trim()) return res.status(400).json({ error: 'phrase required' });
    db.prepare('UPDATE design_concepts SET phrase=? WHERE id=?').run(phrase.trim(), id);
  } else {
    return res.status(400).json({ error: 'unknown action' });
  }

  res.json({ ok: true });
});

// ─── Module 2: Design Brief UI ───────────────────────────────────────────────

app.get('/briefs', (req, res) => {
  const db = getDb();
  const briefs = db.prepare(`
    SELECT b.*, c.phrase, c.angle, c.confidence
    FROM design_briefs b
    JOIN design_concepts c ON c.id = b.concept_id
    ORDER BY b.created_at DESC
  `).all();

  const approved = db.prepare("SELECT COUNT(*) as n FROM design_concepts WHERE status='approved'").get();

  res.send(/* html */`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Design Briefs — Gym Store</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, sans-serif; background: #0f0f0f; color: #e8e8e8; padding: 24px; }
    h1 { color: #f5c842; margin-bottom: 16px; }
    nav { margin-bottom: 24px; }
    nav a { color: #f5c842; text-decoration: none; margin-right: 20px; }
    .gate { padding: 12px 20px; border-radius: 6px; margin-bottom: 24px; font-weight: 600; }
    .gate.warn { background: #3a2a0a; border: 1px solid #8a6a0a; color: #f5c842; }
    .gate.ok { background: #1a3a1a; border: 1px solid #2d6a2d; color: #6fcf6f; }
    .btn { padding: 8px 20px; border: none; border-radius: 4px; cursor: pointer;
           font-weight: 600; font-size: 0.9rem; margin-right: 8px; }
    .btn-gen { background: #f5c842; color: #000; }
    .brief { background: #1a1a1a; border: 1px solid #2e2e2e; border-radius: 8px;
             margin-bottom: 16px; padding: 20px; }
    .brief.approved { border-color: #2d6a2d; }
    .brief.rejected { border-color: #6a1a1a; opacity: 0.5; }
    .phrase { font-size: 1.2rem; font-weight: 700; color: #fff; margin-bottom: 10px; }
    pre { background: #111; padding: 14px; border-radius: 6px; overflow: auto;
          font-size: 0.82rem; line-height: 1.5; color: #ccc; white-space: pre-wrap; }
    .actions { display: flex; gap: 10px; margin-top: 12px; }
    .btn-approve { background: #2d6a2d; color: #fff; }
    .btn-reject  { background: #6a1a1a; color: #fff; }
    .status-badge { font-size: 0.8rem; padding: 3px 10px; border-radius: 12px; font-weight: 600; }
    .sb-approved { background: #2d6a2d; color: #fff; }
    .sb-rejected { background: #6a1a1a; color: #fff; }
    .sb-pending  { background: #333; color: #aaa; }
    .instructions { background: #1a2a3a; border: 1px solid #2a4a6a; border-radius: 8px;
                    padding: 20px; margin-bottom: 24px; }
    .instructions h2 { color: #6ab8ff; margin-bottom: 10px; }
    .instructions code { background: #111; padding: 2px 6px; border-radius: 3px; color: #6ab8ff; }
    .instructions ol { padding-left: 20px; line-height: 2; }
  </style>
</head>
<body>
  <h1>Design Briefs</h1>
  <nav><a href="/">Concepts</a><a href="/briefs">Design Briefs</a><a href="/products">Products</a></nav>

  <div class="gate ${approved.n >= 15 ? 'ok' : 'warn'}">
    ${approved.n >= 15
      ? `✅ ${approved.n} concepts approved — you can generate briefs`
      : `⚠️  Need 15 approved concepts before generating briefs (have ${approved.n})`}
  </div>

  ${approved.n >= 15 ? `
  <button class="btn btn-gen" onclick="generateAll()">Generate Briefs for All Approved Concepts</button>
  <span id="gen-status" style="margin-left:12px;color:#888"></span>
  ` : ''}

  <div class="instructions">
    <h2>MANUAL DESIGN STEP</h2>
    <p style="margin-bottom:10px">For each approved brief, execute the design in Canva (free) or Figma (free):</p>
    <ol>
      <li>Use the typography style and font suggestions from the brief</li>
      <li>Create two versions: white text on black, black text on white</li>
      <li>Export as PNG: minimum 4500 × 5400 px, transparent background</li>
      <li>Save to: <code>designs/ready/[concept_id]_black.png</code> and <code>[concept_id]_white.png</code></li>
      <li>Run <code>node review-designs.js</code> to preview and approve before upload</li>
    </ol>
  </div>

  ${briefs.map(b => {
    let parsed;
    try { parsed = JSON.parse(b.brief_json); } catch { parsed = null; }
    return `
  <div class="brief ${b.status}" id="b${b.id}">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
      <div class="phrase">"${escHtml(b.phrase)}"</div>
      <span class="status-badge sb-${b.status}">${b.status}</span>
    </div>
    <pre>${parsed ? JSON.stringify(parsed, null, 2) : escHtml(b.brief_json)}</pre>
    <div class="actions">
      <button class="btn btn-approve" onclick="briefAction(${b.id},'approve')">✓ Approve</button>
      <button class="btn btn-reject"  onclick="briefAction(${b.id},'reject')">✗ Reject</button>
    </div>
  </div>`;
  }).join('')}

  <script>
    async function generateAll() {
      const el = document.getElementById('gen-status');
      el.textContent = 'Generating… this may take a minute.';
      const res = await fetch('/api/briefs/generate', { method: 'POST' });
      const data = await res.json();
      el.textContent = res.ok ? 'Done — ' + data.generated + ' briefs generated.' : 'Error: ' + data.error;
      if (res.ok) setTimeout(() => location.reload(), 1200);
    }
    async function briefAction(id, action) {
      await fetch('/api/brief/' + id, {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ action })
      });
      location.reload();
    }
  </script>
</body>
</html>`);
});

app.post('/api/briefs/generate', async (req, res) => {
  const db = getDb();
  const approved = db.prepare("SELECT * FROM design_concepts WHERE status='approved'").all();
  if (approved.length < 15) {
    return res.status(400).json({ error: `Need 15 approved concepts, have ${approved.length}` });
  }

  const existingIds = new Set(
    db.prepare('SELECT concept_id FROM design_briefs').all().map(r => r.concept_id)
  );
  const toGenerate = approved.filter(c => !existingIds.has(c.id));

  const insert = db.prepare('INSERT INTO design_briefs (concept_id, brief_json) VALUES (?, ?)');
  let generated = 0;

  for (const concept of toGenerate) {
    try {
      const raw = await callClaude({
        system: `You are an apparel graphic designer briefing a typographer.
Create a design brief for a t-shirt featuring the given phrase.
Output ONLY valid JSON with this exact shape:
{
  "phrase": "exact text to appear on shirt",
  "layout": "describe text placement and sizing hierarchy",
  "typography_style": "describe font character — brutal slab serif / clean sans / distressed vintage / handwritten rough / etc",
  "font_suggestions": ["2-3 specific free Google Font or Canva font names that fit"],
  "color_treatment": "describe how text should look on black shirt + white shirt",
  "graphic_element": "optional — describe any simple graphic if it adds to the joke. null if text-only is stronger",
  "avoid": "specific things that would kill the joke or feel generic",
  "comparable_aesthetic": "name 1-2 existing brands whose visual style fits this concept"
}`,
        user: `Create a design brief for this phrase: "${concept.phrase}"`,
        maxTokens: 1024,
      });
      const parsed = parseJson(raw);
      insert.run(concept.id, JSON.stringify(parsed));
      generated++;
    } catch (err) {
      console.error(`[briefs] Error generating brief for concept ${concept.id}:`, err.message);
    }
  }

  res.json({ ok: true, generated });
});

app.post('/api/brief/:id', (req, res) => {
  const { action } = req.body;
  const id = Number(req.params.id);
  if (!['approve', 'reject'].includes(action)) return res.status(400).json({ error: 'bad action' });
  const db = getDb();
  db.prepare('UPDATE design_briefs SET status=? WHERE id=?')
    .run(action === 'approve' ? 'approved' : 'rejected', id);
  res.json({ ok: true });
});

// ─── Products page (stub — populated by Module 3) ────────────────────────────

app.get('/products', (req, res) => {
  const db = getDb();
  const products = db.prepare('SELECT p.*, c.phrase FROM products p LEFT JOIN design_concepts c ON c.id=p.concept_id ORDER BY p.created_at DESC').all();
  res.send(/* html */`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><title>Products — Gym Store</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, sans-serif; background: #0f0f0f; color: #e8e8e8; padding: 24px; }
    h1 { color: #f5c842; margin-bottom: 16px; }
    nav { margin-bottom: 24px; }
    nav a { color: #f5c842; text-decoration: none; margin-right: 20px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 10px 14px; border-bottom: 1px solid #222; font-size: 0.9rem; }
    th { color: #888; font-size: 0.75rem; text-transform: uppercase; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }
    .badge-draft { background: #333; color: #aaa; }
    .badge-live { background: #2d6a2d; color: #fff; }
    .badge-killed { background: #6a1a1a; color: #fff; }
  </style>
</head>
<body>
  <h1>Products</h1>
  <nav><a href="/">Concepts</a><a href="/briefs">Design Briefs</a><a href="/products">Products</a></nav>
  ${products.length === 0
    ? '<p style="color:#888;margin-top:20px">No products yet. Run <code>node sync.js</code> after completing Module 2.</p>'
    : `<table>
    <thead><tr><th>Phrase</th><th>Shopify ID</th><th>Price (tee)</th><th>Margin</th><th>Status</th></tr></thead>
    <tbody>
    ${products.map(p => `<tr>
      <td>${escHtml(p.phrase || '—')}</td>
      <td>${p.shopify_id || '—'}</td>
      <td>${p.price_tee ? '€' + p.price_tee.toFixed(2) : '—'}</td>
      <td>${p.margin_pct ? p.margin_pct.toFixed(1) + '%' : '—'}</td>
      <td><span class="badge badge-${p.status}">${p.status}</span></td>
    </tr>`).join('')}
    </tbody></table>`}
</body>
</html>`);
});

// ─── Shared helpers ───────────────────────────────────────────────────────────

function escHtml(str) {
  return String(str ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function escAttr(str) {
  return String(str ?? '').replace(/"/g, '&quot;');
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n[server] Approval UI running at http://localhost:${PORT}\n`);
});
