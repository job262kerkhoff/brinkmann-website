import 'dotenv/config';

function shopifyUrl(path) {
  const shop = process.env.SHOPIFY_SHOP_URL;
  if (!shop) throw new Error('SHOPIFY_SHOP_URL not set in .env');
  return `https://${shop}/admin/api/2024-04${path}`;
}

function headers() {
  const token = process.env.SHOPIFY_ACCESS_TOKEN;
  if (!token) throw new Error('SHOPIFY_ACCESS_TOKEN not set in .env');
  return {
    'X-Shopify-Access-Token': token,
    'Content-Type': 'application/json',
  };
}

async function sGet(path) {
  const res = await fetch(shopifyUrl(path), { headers: headers() });
  if (!res.ok) throw new Error(`Shopify GET ${path} → ${res.status}: ${await res.text()}`);
  return res.json();
}

async function sPost(path, body) {
  const res = await fetch(shopifyUrl(path), {
    method: 'POST', headers: headers(), body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Shopify POST ${path} → ${res.status}: ${await res.text()}`);
  return res.json();
}

async function sPut(path, body) {
  const res = await fetch(shopifyUrl(path), {
    method: 'PUT', headers: headers(), body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Shopify PUT ${path} → ${res.status}: ${await res.text()}`);
  return res.json();
}

export async function createDraftProduct(payload) {
  const data = await sPost('/products.json', { product: { ...payload, status: 'draft' } });
  return data.product;
}

export async function publishProduct(shopifyId) {
  const data = await sPut(`/products/${shopifyId}.json`, {
    product: { id: shopifyId, status: 'active' },
  });
  return data.product;
}

export async function unpublishProduct(shopifyId) {
  const data = await sPut(`/products/${shopifyId}.json`, {
    product: { id: shopifyId, status: 'draft' },
  });
  return data.product;
}

export async function getOrders(params = '') {
  return sGet(`/orders.json${params}`);
}

export async function getProducts() {
  return sGet('/products.json');
}

// EU compliance footer appended to every product description
export const EU_FOOTER = `
<p><small>
Gratis retourneren binnen 14 dagen (EU consumentenrecht). / Free returns within 14 days (EU consumer rights).<br>
Alle prijzen inclusief BTW. / All prices include VAT.<br>
Fulfilled via Printify.
</small></p>`;
