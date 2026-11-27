// Wiring: reads the controls, filters and sorts the deals, renders the
// board, and handles the #/deal/<id> detail route. Runs entirely in the
// browser from the site's own files.

import { deals, CHECKED_AT } from "./deals.js";
import { filterDeals, sortDeals, uniqueValues, totals, discountOf } from "./filters.js";
import { dealCard, dealDetail, emptyState, checkedLabel } from "./render.js";

const board = document.getElementById("board");
const countLine = document.getElementById("count-line");
const searchInput = document.getElementById("search");
const categoryRow = document.getElementById("categories");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("min-discount");
const verdictSelect = document.getElementById("verdict");
const sortSelect = document.getElementById("sort");
const detailView = document.getElementById("detail");
const controlsView = document.getElementById("controls");
const statsBar = document.getElementById("stats");

const criteria = { query: "", category: "All", store: "All", minDiscount: 0, verdict: "All" };
let sortMode = "discount";

function buildControls() {
  uniqueValues(deals, "category").forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = category;
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      criteria.category = criteria.category === category ? "All" : category;
      syncChips();
      renderBoard();
    });
    categoryRow.appendChild(button);
  });
  uniqueValues(deals, "store").forEach((store) => {
    const option = document.createElement("option");
    option.value = store;
    option.textContent = store;
    storeSelect.appendChild(option);
  });
}

function syncChips() {
  categoryRow.querySelectorAll(".chip").forEach((chip) => {
    const active = chip.textContent === criteria.category;
    chip.classList.toggle("active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
}

function renderStats() {
  const all = totals(deals);
  statsBar.innerHTML =
    "<strong>" + all.count + " deals</strong><span>Average discount " + all.avgDiscount +
    "%</span><span>Total savings $" + all.savings.toLocaleString("en-US") +
    "</span><span>All prices checked " + checkedLabel(CHECKED_AT) + "</span>";
}

function renderBoard() {
  const shown = sortDeals(filterDeals(deals, criteria), sortMode);
  board.innerHTML = shown.length ? shown.map(dealCard).join("") : emptyState();
  const shownTotals = totals(shown);
  countLine.textContent =
    "Showing " + shown.length + " of " + deals.length + " deals" +
    (shown.length ? " · average discount " + shownTotals.avgDiscount + "% · total savings $" +
      shownTotals.savings.toLocaleString("en-US") : "");
}

function renderRoute() {
  const match = window.location.hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (!match) {
    detailView.hidden = true;
    detailView.innerHTML = "";
    controlsView.hidden = false;
    board.hidden = false;
    countLine.hidden = false;
    renderBoard();
    return;
  }
  const deal = deals.find((item) => item.id === match[1]);
  if (!deal) {
    window.location.hash = "#/";
    return;
  }
  const sameProduct = deals.filter(
    (item) => item.id !== deal.id && item.title === deal.title,
  );
  controlsView.hidden = true;
  board.hidden = true;
  countLine.hidden = true;
  detailView.hidden = false;
  detailView.innerHTML = dealDetail(deal, sameProduct);
  window.scrollTo(0, 0);
}

searchInput.addEventListener("input", () => {
  criteria.query = searchInput.value;
  renderBoard();
});
storeSelect.addEventListener("change", () => {
  criteria.store = storeSelect.value;
  renderBoard();
});
discountSelect.addEventListener("change", () => {
  criteria.minDiscount = Number(discountSelect.value);
  renderBoard();
});
verdictSelect.addEventListener("change", () => {
  criteria.verdict = verdictSelect.value;
  renderBoard();
});
sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  renderBoard();
});
window.addEventListener("hashchange", renderRoute);

buildControls();
renderStats();
renderRoute();
