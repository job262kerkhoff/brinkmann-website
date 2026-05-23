import 'dotenv/config';

const BASE = 'https://api.printify.com/v1';

function headers() {
  if (!process.env.PRINTIFY_API_KEY) throw new Error('PRINTIFY_API_KEY not set in .env');
  return { Authorization: `Bearer ${process.env.PRINTIFY_API_KEY}`, 'Content-Type': 'application/json' };
}

async function pGet(path) {
  const res = await fetch(`${BASE}${path}`, { headers: headers() });
  if (!res.ok) throw new Error(`Printify GET ${path} → ${res.status}: ${await res.text()}`);
  return res.json();
}

async function pPost(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST', headers: headers(), body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Printify POST ${path} → ${res.status}: ${await res.text()}`);
  return res.json();
}

export async function getShops() {
  return pGet('/shops.json');
}

export async function getShopId() {
  const shops = await getShops();
  if (!shops.length) throw new Error('No Printify shops found — connect your shop in Printify first');
  return shops[0].id;
}

// Returns all print providers for a given blueprint with rating + location info
export async function getProvidersForBlueprint(blueprintId) {
  return pGet(`/catalog/blueprints/${blueprintId}/print_providers.json`);
}

// EU-capable print providers — non-exhaustive, checked against Printify catalog
export const EU_PROVIDER_IDS = [
  99,   // Print Pigeons (NL)
  4,    // SwiftPOD
  9,    // Monster Digital (EU warehouse option)
  29,   // Printify Express (UK)
  50,   // Drive Fulfillment
];

// Standard blueprint IDs — Gildan 5000 equivalent and unisex hoodie
export const BLUEPRINT_TEE     = 6;   // Unisex Heavy Cotton Tee (Gildan 5000)
export const BLUEPRINT_HOODIE  = 92;  // Unisex Heavy Blend Hooded Sweatshirt

export async function createProduct(shopId, payload) {
  return pPost(`/shops/${shopId}/products.json`, payload);
}

export async function publishProduct(shopId, productId) {
  return pPost(`/shops/${shopId}/products/${productId}/publish.json`, {
    title: true, description: true, images: true, variants: true, tags: true,
  });
}

export async function getVariantsForProvider(blueprintId, providerId) {
  return pGet(`/catalog/blueprints/${blueprintId}/print_providers/${providerId}/variants.json`);
}
