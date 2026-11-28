// Wiring: page state, filter controls, and the initial render.
import { DEALS } from "./data.js";
import { SORTS, applyFilters, uniqueValues } from "./filters.js";
import { renderCompare, renderDeals, renderStats } from "./render.js";

const state = { query: "", category: "All", store: "All", minOff: 0, sort: "best", newLowsOnly: false };

const $ = (id) => document.getElementById(id);
const listEl = $("deal-list");
const countEl = $("result-count");
const compareEl = $("compare");

function fillSelect(select, values, allLabel) {
  for (const v of values) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    select.append(opt);
  }
  select.value = allLabel;
}

function refresh() {
  const shown = applyFilters(DEALS, state);
  renderDeals(shown, listEl, DEALS);
  countEl.textContent = shown.length === DEALS.length
    ? `Showing all ${DEALS.length} deals`
    : `Showing ${shown.length} of ${DEALS.length} deals`;
  const compareVisible = !state.query && state.category === "All" && state.store === "All" && !state.minOff && !state.newLowsOnly;
  compareEl.hidden = !compareVisible;
}

fillSelect($("category"), ["All", ...uniqueValues(DEALS, "category")], "All");
fillSelect($("store"), ["All", ...uniqueValues(DEALS, "store")], "All");
for (const [v, label] of [["0", "Any discount"], ["20", "20% off or more"], ["30", "30% off or more"], ["40", "40% off or more"], ["50", "50% off or more"]]) {
  const opt = document.createElement("option");
  opt.value = v;
  opt.textContent = label;
  $("minoff").append(opt);
}
$("minoff").value = "0";
for (const [key, s] of Object.entries(SORTS)) {
  const opt = document.createElement("option");
  opt.value = key;
  opt.textContent = s.label;
  $("sort").append(opt);
}
$("sort").value = "best";

$("search").addEventListener("input", (e) => { state.query = e.target.value; refresh(); });
$("category").addEventListener("change", (e) => { state.category = e.target.value; refresh(); });
$("store").addEventListener("change", (e) => { state.store = e.target.value; refresh(); });
$("minoff").addEventListener("change", (e) => { state.minOff = Number(e.target.value); refresh(); });
$("sort").addEventListener("change", (e) => { state.sort = e.target.value; refresh(); });
$("newlows").addEventListener("change", (e) => { state.newLowsOnly = e.target.checked; refresh(); });
$("clear").addEventListener("click", () => {
  Object.assign(state, { query: "", category: "All", store: "All", minOff: 0, sort: "best", newLowsOnly: false });
  $("search").value = "";
  $("category").value = "All";
  $("store").value = "All";
  $("minoff").value = "0";
  $("sort").value = "best";
  $("newlows").checked = false;
  refresh();
});

renderStats(DEALS, $("stats"));
renderCompare(DEALS, compareEl);
refresh();
