/**
 * Pricing validation — blocks any product under 40% net margin.
 * Formula: (printify_cost + shopify_fee + payment_processing + returns_reserve) / sell_price
 */

const SHOPIFY_FEE_PCT     = 0.02;   // 2%
const PAYMENT_PCT         = 0.014;  // 1.4%
const PAYMENT_FIXED       = 0.25;   // €0.25 per transaction
const RETURNS_RESERVE_PCT = 0.05;   // 5%
const MIN_MARGIN_PCT      = 0.40;   // 40% floor

export function validateMargin(printifyCost, sellPrice) {
  const shopifyFee   = sellPrice * SHOPIFY_FEE_PCT;
  const payment      = sellPrice * PAYMENT_PCT + PAYMENT_FIXED;
  const returns      = sellPrice * RETURNS_RESERVE_PCT;
  const totalCost    = printifyCost + shopifyFee + payment + returns;
  const netProfit    = sellPrice - totalCost;
  const marginPct    = netProfit / sellPrice;

  return {
    printifyCost,
    sellPrice,
    shopifyFee: +shopifyFee.toFixed(2),
    payment:    +payment.toFixed(2),
    returns:    +returns.toFixed(2),
    totalCost:  +totalCost.toFixed(2),
    netProfit:  +netProfit.toFixed(2),
    marginPct:  +marginPct.toFixed(4),
    passes:     marginPct >= MIN_MARGIN_PCT,
  };
}

export function formatMarginReport(result) {
  const pct = (result.marginPct * 100).toFixed(1);
  const lines = [
    `Sell price:        €${result.sellPrice.toFixed(2)}`,
    `Printify cost:   - €${result.printifyCost.toFixed(2)}`,
    `Shopify fee (2%):- €${result.shopifyFee.toFixed(2)}`,
    `Payment proc.:   - €${result.payment.toFixed(2)}`,
    `Returns (5%):    - €${result.returns.toFixed(2)}`,
    `─────────────────────────`,
    `Net profit:        €${result.netProfit.toFixed(2)} (${pct}%)`,
    result.passes ? `✅ Margin OK (≥40%)` : `❌ BLOCKED — margin ${pct}% is below 40% minimum`,
  ];
  return lines.join('\n');
}
