// Filtering and sorting for the deal list. Pure functions over the deal array.
import { discountPct, savedAmount } from "./data.js";

export const SORTS = {
  best: { label: "Best deals first", fn: byBestDeal },
  savings: { label: "Biggest savings ($)", fn: bySavings },
  priceAsc: { label: "Price: low to high", fn: byPriceAsc },
  priceDesc: { label: "Price: high to low", fn: byPriceDesc },
  newlow: { label: "New lows first", fn: byNewLow },
};

export function byBestDeal(a, b) {
  return discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a);
}

export function bySavings(a, b) {
  return savedAmount(b) - savedAmount(a) || discountPct(b) - discountPct(a);
}

export function byPriceAsc(a, b) {
  return a.sale - b.sale;
}

export function byPriceDesc(a, b) {
  return b.sale - a.sale;
}

const SIGNAL_RANK = { "NEW LOW": 0, "STRONG DEAL": 1, "ROUTINE": 2, "INFLATED": 3 };

export function byNewLow(a, b) {
  return SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal] || byBestDeal(a, b);
}

// state: { query, category, store, minOff, sort, newLowsOnly }
export function applyFilters(deals, state) {
  const q = (state.query || "").trim().toLowerCase();
  const out = deals.filter((d) => {
    if (state.category && state.category !== "All" && d.category !== state.category) return false;
    if (state.store && state.store !== "All" && d.store !== state.store) return false;
    if (state.minOff && discountPct(d) < state.minOff) return false;
    if (state.newLowsOnly && d.signal !== "NEW LOW") return false;
    if (q && !(d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q) || d.store.toLowerCase().includes(q))) return false;
    return true;
  });
  const sort = SORTS[state.sort] || SORTS.best;
  return out.slice().sort(sort.fn);
}

export function uniqueValues(deals, field) {
  return [...new Set(deals.map((d) => d[field]))].sort();
}
