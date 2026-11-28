// Cross-store comparison: group deals for the same product sold at several stores.
import { discountPct, money } from "./data.js";

// Returns groups of deals sharing a `group` key, cheapest first.
export function compareGroups(deals) {
  const byKey = new Map();
  for (const d of deals) {
    if (!d.group) continue;
    if (!byKey.has(d.group)) byKey.set(d.group, []);
    byKey.get(d.group).push(d);
  }
  const groups = [];
  for (const [key, rows] of byKey) {
    if (rows.length < 2) continue;
    const sorted = rows.slice().sort((a, b) => a.sale - b.sale);
    groups.push({
      key,
      name: rows[0].name,
      rows: sorted,
      cheapest: sorted[0],
      spread: sorted[sorted.length - 1].sale - sorted[0].sale,
    });
  }
  // Biggest price spread first — the comparisons that save the most money.
  return groups.sort((a, b) => b.spread - a.spread);
}

// One-line "also at" text for a deal card, e.g. "Also at Walmart $149 · Target $149.99".
export function alsoAtLine(deal, deals) {
  if (!deal.group) return "";
  const others = deals
    .filter((d) => d.group === deal.group && d.id !== deal.id)
    .sort((a, b) => a.sale - b.sale);
  if (!others.length) return "";
  return "Also at " + others.map((d) => `${d.store} ${money(d.sale)}`).join(" · ");
}
