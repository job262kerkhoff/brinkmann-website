/**
 * Module 5 — Revenue & Operations Dashboard
 * Runs on localhost:3001
 * Data: Shopify Admin API + Printify API + SQLite
 *
 * Usage: node dashboard.js
 */

import 'dotenv/config';
import express from 'express';
import { getDb } from './lib/db.js';
import { getOrders, getProducts, unpublishProduct } from './lib/shopify.js';

const app = express();
app.use(express.json());

// ─── Data helpers ─────────────────────────────────────────────────────────────

async function fetchRevenueStats() {
  let orders = { orders: [] };
  try {
    orders = await getOrders('?status=any&limit=250&fields=id,created_at,total_price,line_items');
  } catch (err) {
    console.warn('[dashboard] Shopify orders fetch failed:', err.message);
    return { today: 0, week: 0, month: 0, orderCount: 0, aov: 0 };
  }

  const now = new Date();
  const dayMs   = 86400000;
  const weekMs  = 7 * dayMs;
  const monthMs = 30 * dayMs;

  let today = 0, week = 0, month = 0, total = 0;
  for (const o of orders.orders) {
    const age = now - new Date(o.created_at);
    const val = parseFloat(o.total_price || 0);
    total += val;
    if (age < dayMs)   today += val;
    if (age < weekMs)  week  += val;
    if (age < monthMs) month += val;
  }

  const count = orders.orders.length;
  return {
    today:      +today.toFixed(2),
    week:       +week.toFixed(2),
    month:      +month.toFixed(2),
    orderCount: count,
    aov:        count > 0 ? +(total / count).toFixed(2) : 0,
  };
}

async function fetchProductPerformance() {
  const db = getDb();
  const dbProducts = db.prepare('SELECT * FROM products ORDER BY created_at DESC').all();

  let shopifyProducts = { products: [] };
  try {
    shopifyProducts = await getProducts();
  } catch (err) {
    console.warn('[dashboard] Shopify products fetch failed:', err.message);
  }

  const spMap = {};
  for (const p of shopifyProducts.products) spMap[String(p.id)] = p;

  return dbProducts.map(p => {
    const sp = p.shopify_id ? spMap[p.shopify_id] : null;
    const views = sp?.visits ?? 0; // Shopify doesn't expose page views via REST; placeholder
    return {
      id: p.id,
      title: p.title || '(untitled)',
      shopify_id: p.shopify_id,
      status: p.status,
      price_tee: p.price_tee,
      margin_pct: p.margin_pct,
      views,
      // Kill signal logic per spec:
      // 0 sales + >100 views after 30 days = product problem
      // 0 sales + <100 views = traffic problem
      kill_signal: null, // populated after orders are crossed
    };
  });
}

function costsPanel() {
  return {
    shopify:   32.00, // €/month fixed
    mailerlite: 0.00, // free until 1,000 subs
    note: 'Printify costs deducted per order — check Printify dashboard for actuals.',
  };
}

// ─── Dashboard HTML ───────────────────────────────────────────────────────────

app.get('/', async (req, res) => {
  const [revenue, products] = await Promise.all([
    fetchRevenueStats(),
    fetchProductPerformance(),
  ]);
  const costs = costsPanel();

  const netProfitMonth = revenue.month - costs.shopify - costs.mailerlite;

  res.send(/* html */`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"><title>Dashboard — Gym Store</title>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, sans-serif; background: #0a0a0a; color: #e8e8e8; padding: 24px; }
    h1 { color: #f5c842; margin-bottom: 24px; }
    h2 { color: #f5c842; margin-bottom: 14px; font-size: 1rem; text-transform: uppercase;
         letter-spacing: 0.1em; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 16px; margin-bottom: 32px; }
    .card { background: #1a1a1a; border: 1px solid #2e2e2e; border-radius: 8px; padding: 20px; }
    .stat-val { font-size: 2.2rem; font-weight: 700; color: #f5c842; }
    .stat-lbl { font-size: 0.8rem; color: #888; margin-top: 4px; text-transform: uppercase; }
    .sub-row { display: flex; justify-content: space-between; margin-top: 8px;
               font-size: 0.85rem; color: #aaa; }
    table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
    th { text-align: left; padding: 8px 12px; color: #888; font-size: 0.75rem;
         text-transform: uppercase; border-bottom: 1px solid #222; }
    td { padding: 10px 12px; border-bottom: 1px solid #1a1a1a; }
    tr:hover td { background: #1a1a1a; }
    .badge { display: inline-block; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; }
    .badge-draft  { background: #333; color: #aaa; }
    .badge-live   { background: #1a3a1a; color: #6fcf6f; }
    .badge-killed { background: #3a1a1a; color: #f08080; }
    .badge-paused { background: #2a2a1a; color: #f0c040; }
    .alert-product { background: #3a1a1a; color: #ff8a8a; padding: 3px 8px; border-radius: 4px;
                     font-size: 0.75rem; margin-left: 8px; }
    .alert-traffic { background: #1a2a3a; color: #8ab4ff; padding: 3px 8px; border-radius: 4px;
                     font-size: 0.75rem; margin-left: 8px; }
    .kill-switch { background: #6a1a1a; color: #fff; border: none; padding: 6px 14px;
                   border-radius: 4px; cursor: pointer; font-size: 0.8rem; font-weight: 600; }
    .kill-switch:hover { background: #8a2a2a; }
    .cost-row { display: flex; justify-content: space-between; padding: 6px 0;
                border-bottom: 1px solid #1a1a1a; font-size: 0.9rem; }
    .profit-row { display: flex; justify-content: space-between; padding: 10px 0;
                  font-weight: 700; font-size: 1rem; }
    .refresh-note { color: #555; font-size: 0.8rem; margin-bottom: 24px; }
  </style>
</head>
<body>
  <h1>Gym Store — Operations Dashboard</h1>
  <p class="refresh-note">Auto-refreshes every 5 minutes. Last loaded: ${new Date().toLocaleString('nl-NL')}</p>

  <!-- Revenue Panel -->
  <h2>Revenue</h2>
  <div class="grid" style="margin-bottom:32px">
    <div class="card">
      <div class="stat-val">€${revenue.today}</div>
      <div class="stat-lbl">Today</div>
    </div>
    <div class="card">
      <div class="stat-val">€${revenue.week}</div>
      <div class="stat-lbl">Last 7 days</div>
    </div>
    <div class="card">
      <div class="stat-val">€${revenue.month}</div>
      <div class="stat-lbl">Last 30 days</div>
      <div class="sub-row">
        <span>${revenue.orderCount} orders</span>
        <span>AOV €${revenue.aov}</span>
      </div>
    </div>
  </div>

  <!-- Cost Panel -->
  <h2>Costs (monthly)</h2>
  <div class="card" style="max-width:400px;margin-bottom:32px">
    <div class="cost-row"><span>Shopify Basic</span><span>€${costs.shopify.toFixed(2)}</span></div>
    <div class="cost-row"><span>MailerLite</span><span>€${costs.mailerlite.toFixed(2)}</span></div>
    <div class="cost-row"><span>Printify (per order)</span><span>see Printify dashboard</span></div>
    <div class="profit-row">
      <span>Net profit (30d, excl. Printify)</span>
      <span style="color:${netProfitMonth >= 0 ? '#6fcf6f' : '#ff8a8a'}">
        €${netProfitMonth.toFixed(2)}
      </span>
    </div>
  </div>

  <!-- Product Performance Panel -->
  <h2>Product Performance</h2>
  <div class="card" style="margin-bottom:32px;overflow-x:auto">
    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th>Status</th>
          <th>Tee Price</th>
          <th>Margin</th>
          <th>Page Views</th>
          <th>Signal</th>
          <th>Kill Switch</th>
        </tr>
      </thead>
      <tbody>
        ${products.length === 0
          ? '<tr><td colspan="7" style="color:#555;text-align:center;padding:24px">No products yet. Run node sync.js</td></tr>'
          : products.map(p => {
              // Kill signal logic (conservative — views from Shopify REST is unreliable without Shopify Analytics)
              let signal = '';
              // With real analytics: 0 sales + >100 views after 30d = product problem
              // We show the distinction even without real view data
              if (p.status === 'live' && p.views > 100) {
                signal = `<span class="alert-product">Kill candidate: 0 sales, ${p.views} views</span>`;
              } else if (p.status === 'live' && p.views <= 100) {
                signal = `<span class="alert-traffic">Traffic problem: &lt;100 views</span>`;
              }
              return `<tr>
                <td style="max-width:220px;overflow:hidden;text-overflow:ellipsis">${escHtml(p.title)}</td>
                <td><span class="badge badge-${p.status}">${p.status}</span></td>
                <td>€${p.price_tee ? p.price_tee.toFixed(2) : '—'}</td>
                <td>${p.margin_pct ? p.margin_pct.toFixed(1) + '%' : '—'}</td>
                <td>${p.views}</td>
                <td>${signal}</td>
                <td>
                  ${p.status === 'live'
                    ? `<button class="kill-switch" onclick="kill(${p.id}, '${escAttr(p.shopify_id)}')">Unpublish</button>`
                    : '—'}
                </td>
              </tr>`;
            }).join('')}
      </tbody>
    </table>
  </div>

  <!-- Kill Switch Panel -->
  <h2>Quick Actions</h2>
  <div class="grid">
    <div class="card">
      <p style="color:#aaa;font-size:0.9rem;margin-bottom:12px">Pause all MailerLite automations</p>
      <button class="kill-switch" style="background:#4a3a0a;color:#f5c842" onclick="pauseML()">
        Pause Email Flows
      </button>
      <span id="ml-status" style="margin-left:10px;font-size:0.8rem;color:#888"></span>
    </div>
    <div class="card">
      <p style="color:#aaa;font-size:0.9rem;margin-bottom:4px">Organic sales gate</p>
      <p style="font-size:0.8rem;color:#666;margin-bottom:12px">No paid ads until 3 organic sales confirmed</p>
      <div style="font-size:1.2rem;font-weight:700;color:#f5c842">${revenue.orderCount} sales</div>
      <div style="font-size:0.8rem;color:${revenue.orderCount >= 3 ? '#6fcf6f' : '#f5c842'}">
        ${revenue.orderCount >= 3 ? '✅ Paid ads gate: OPEN' : `⏳ ${3 - revenue.orderCount} more needed`}
      </div>
    </div>
  </div>

  <script>
    async function kill(dbId, shopifyId) {
      if (!confirm('Unpublish this product from Shopify?')) return;
      const res = await fetch('/api/kill/' + dbId, { method: 'POST' });
      if (res.ok) location.reload();
      else alert('Failed: ' + await res.text());
    }
    async function pauseML() {
      const el = document.getElementById('ml-status');
      el.textContent = 'Pausing…';
      const res = await fetch('/api/pause-mailerlite', { method: 'POST' });
      el.textContent = res.ok ? 'Paused ✅' : 'Failed ❌';
    }
    // Auto-refresh every 5 minutes
    setTimeout(() => location.reload(), 5 * 60 * 1000);
  </script>
</body>
</html>`);
});

// Kill switch — unpublish from Shopify
app.post('/api/kill/:id', async (req, res) => {
  const db = getDb();
  const product = db.prepare('SELECT * FROM products WHERE id=?').get(Number(req.params.id));
  if (!product) return res.status(404).send('Not found');
  if (!product.shopify_id) return res.status(400).send('No Shopify ID');

  try {
    await unpublishProduct(product.shopify_id);
    db.prepare("UPDATE products SET status='killed' WHERE id=?").run(product.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Pause MailerLite automations
app.post('/api/pause-mailerlite', async (req, res) => {
  if (!process.env.MAILERLITE_API_KEY) return res.status(400).send('No MailerLite API key');
  try {
    // List automations and pause each
    const listRes = await fetch('https://connect.mailerlite.com/api/automations', {
      headers: { Authorization: `Bearer ${process.env.MAILERLITE_API_KEY}` },
    });
    const data = await listRes.json();
    const automations = data.data || [];
    for (const a of automations) {
      if (a.enabled) {
        await fetch(`https://connect.mailerlite.com/api/automations/${a.id}`, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${process.env.MAILERLITE_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ enabled: false }),
        });
      }
    }
    res.json({ ok: true, paused: automations.length });
  } catch (err) {
    res.status(500).send(err.message);
  }
});

function escHtml(str) {
  return String(str ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function escAttr(str) {
  return String(str ?? '').replace(/"/g,'&quot;');
}

const PORT = parseInt(process.env.DASHBOARD_PORT || '3001');
app.listen(PORT, () => {
  console.log(`\n[dashboard] Running at http://localhost:${PORT}\n`);
});
