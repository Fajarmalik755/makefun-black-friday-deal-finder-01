// Rendering: turns filtered deals into DOM. No data fetching, no network.
import { CHECKED_LABEL, SOURCES, STORES, discountPct, money, savedAmount } from "./data.js";
import { alsoAtLine, compareGroups } from "./compare.js";

const SIGNAL_CLASS = {
  "NEW LOW": "sig-new",
  "STRONG DEAL": "sig-strong",
  "ROUTINE": "sig-routine",
  "INFLATED": "sig-inflated",
};

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}

export function renderStats(deals, into) {
  const stores = new Set(deals.map((d) => d.store)).size;
  const cats = new Set(deals.map((d) => d.category)).size;
  const maxOff = Math.max(...deals.map(discountPct));
  const newLows = deals.filter((d) => d.signal === "NEW LOW").length;
  into.textContent = "";
  const stats = [
    [`${deals.length}`, "deals checked"],
    [`${stores}`, "stores"],
    [`${cats}`, "categories"],
    [`${maxOff}%`, "biggest cut"],
    [`${newLows}`, "new lows"],
  ];
  for (const [num, label] of stats) {
    const box = el("div", "stat");
    box.append(el("strong", null, num), el("span", null, label));
    into.append(box);
  }
}

export function renderDealCard(deal, deals) {
  const card = el("article", "deal");
  const pct = discountPct(deal);

  const head = el("div", "deal-head");
  head.append(el("span", "deal-cat", deal.category), el("span", "deal-store", deal.store));
  card.append(head);

  card.append(el("h3", "deal-name", deal.name));

  const prices = el("div", "deal-prices");
  prices.append(el("span", "deal-sale", money(deal.sale)));
  prices.append(el("span", "deal-usual", money(deal.usual)));
  prices.append(el("span", "deal-off", `−${pct}%`));
  card.append(prices);

  const meta = el("div", "deal-meta");
  meta.append(el("span", "deal-save", `You save ${money(savedAmount(deal))}`));
  meta.append(el("span", `deal-signal ${SIGNAL_CLASS[deal.signal]}`, deal.signal));
  card.append(meta);

  card.append(el("p", "deal-evidence", deal.evidence));

  const also = alsoAtLine(deal, deals);
  if (also) card.append(el("p", "deal-also", also));

  const foot = el("div", "deal-foot");
  const view = el("a", "deal-link", `View at ${deal.store}`);
  view.href = STORES[deal.store].url;
  view.target = "_blank";
  view.rel = "noopener";
  foot.append(view);
  const src = SOURCES[deal.source];
  const srcLink = el("a", "deal-source", `Source: ${src.name}`);
  srcLink.href = src.url;
  srcLink.target = "_blank";
  srcLink.rel = "noopener";
  foot.append(srcLink);
  card.append(foot);

  card.append(el("p", "deal-checked", `Price checked ${CHECKED_LABEL}`));
  return card;
}

export function renderDeals(deals, into, allDeals) {
  into.textContent = "";
  if (!deals.length) {
    into.append(el("p", "empty", "No deals match. Loosen a filter or clear the search."));
    return;
  }
  for (const d of deals) into.append(renderDealCard(d, allDeals));
}

export function renderCompare(deals, into) {
  const groups = compareGroups(deals);
  into.textContent = "";
  if (!groups.length) return;
  into.append(el("h2", null, "Same product, compared across stores"));
  into.append(el("p", "compare-note", "The same product is often cheapest at one store and dearer at another. Prices checked " + CHECKED_LABEL + "."));
  for (const g of groups) {
    const box = el("section", "compare-group");
    box.append(el("h3", null, g.name));
    const table = el("table", "compare-table");
    const head = document.createElement("tr");
    for (const h of ["Store", "Sale price", "Usual price", "Off", "Verdict"]) head.append(el("th", null, h));
    table.append(head);
    for (const row of g.rows) {
      const tr = document.createElement("tr");
      if (row.id === g.cheapest.id) tr.className = "cheapest";
      tr.append(el("td", null, row.store));
      tr.append(el("td", null, money(row.sale)));
      tr.append(el("td", null, money(row.usual)));
      tr.append(el("td", null, `−${discountPct(row)}%`));
      tr.append(el("td", null, row.id === g.cheapest.id ? "Cheapest" : `+${money(row.sale - g.cheapest.sale)} more`));
      table.append(tr);
    }
    box.append(table);
    into.append(box);
  }
}
