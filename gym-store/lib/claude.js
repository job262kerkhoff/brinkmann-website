import Anthropic from '@anthropic-ai/sdk';

// Fetch the current recommended Sonnet model from Anthropic docs at startup.
// Model string is cached for the process lifetime — one fetch per run.
let _model = null;

async function resolveModel() {
  if (_model) return _model;

  try {
    const res = await fetch('https://docs.anthropic.com/en/docs/about-claude/models', {
      headers: { 'User-Agent': 'gym-store-pod/1.0' },
      signal: AbortSignal.timeout(8000),
    });
    const html = await res.text();
    // Extract the latest claude-sonnet model ID from the docs page
    const match = html.match(/claude-sonnet-[\d-]+/g);
    if (match && match.length > 0) {
      // Sort descending — highest date wins
      const sorted = [...new Set(match)].sort().reverse();
      _model = sorted[0];
      console.log(`[claude] resolved model: ${_model}`);
      return _model;
    }
  } catch (err) {
    console.warn(`[claude] could not fetch model from docs (${err.message}), using fallback`);
  }

  // Fallback: latest known Sonnet at build time
  _model = 'claude-sonnet-4-5';
  console.log(`[claude] using fallback model: ${_model}`);
  return _model;
}

export async function getClient() {
  if (!process.env.ANTHROPIC_API_KEY) throw new Error('ANTHROPIC_API_KEY not set in .env');
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
}

export async function callClaude({ system, user, maxTokens = 2048 }) {
  const [client, model] = await Promise.all([getClient(), resolveModel()]);
  const msg = await client.messages.create({
    model,
    max_tokens: maxTokens,
    system,
    messages: [{ role: 'user', content: user }],
  });
  return msg.content[0].text;
}

export function parseJson(raw) {
  // Strip markdown code fences if Claude wraps the JSON
  const cleaned = raw.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/i, '').trim();
  return JSON.parse(cleaned);
}
