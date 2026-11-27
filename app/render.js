// Rendering: turns deals into DOM. One card per deal on the board, one
// detail page per deal on a #/deal/<id> route. All text comes from the data
// file; nothing is fetched from the network.

import { discountOf, savedOf } from "./filters.js";

export function money(amount) {
  return "$" + amount.toFixed(2).replace(/\.00$/, "");
}

export function checkedLabel(iso) {
  const date = new Date(iso);
  return date.toLocaleString("en-US", {
    month: "short", day: "numeric", year: "numeric",
    hour: "numeric", minute: "2-digit", timeZoneName: "short", timeZone: "UTC",
  });
}

const VERDICT_CLASS = {
  "REAL DEAL": "verdict-real",
  "SOLID PRICE": "verdict-solid",
  "ROUTINE SALE": "verdict-routine",
};

function verdictBadge(verdict) {
  return '<span class="verdict ' + (VERDICT_CLASS[verdict] || "") + '">' + verdict + "</span>";
}

export function dealCard(deal) {
  const off = discountOf(deal);
  const saved = savedOf(deal);
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-top">' + verdictBadge(deal.verdict) +
    '<span class="off">−' + off + "%</span></div>" +
    '<h3><a href="#/deal/' + deal.id + '">' + deal.title + "</a></h3>" +
    '<p class="meta">' + deal.category + " · " + deal.store + "</p>" +
    '<p class="prices"><span class="price">' + money(deal.price) + '</span> ' +
    '<span class="was">' + money(deal.was) + "</span></p>" +
    '<p class="save">You save ' + money(saved) + " (" + off + "% off)</p>" +
    '<p class="evidence">' + deal.evidence + "</p>" +
    (deal.note ? '<p class="note">Note: ' + deal.note + "</p>" : "") +
    '<p class="checked">Price checked ' + checkedLabel(deal.checked) + "</p>" +
    '<p class="source">Source: ' + deal.source + "</p>" +
    '<div class="actions"><a class="btn-store" href="' + deal.url + '" target="_blank" rel="noopener">View at ' + deal.store + " ↗</a>" +
    '<a class="btn-detail" href="#/deal/' + deal.id + '">Details</a></div>' +
    "</article>"
  );
}

export function dealDetail(deal, sameProduct) {
  const off = discountOf(deal);
  const saved = savedOf(deal);
  let compare = "";
  if (sameProduct.length) {
    const rows = sameProduct
      .map((other) =>
        "<li><strong>" + other.store + ":</strong> " + money(other.price) +
        " (was " + money(other.was) + ", −" + discountOf(other) + "%)" +
        (other.price < deal.price ? " — cheaper by " + money(deal.price - other.price) : "") + "</li>",
      )
      .join("");
    compare =
      '<section class="compare"><h3>Same product at another store</h3><ul>' + rows + "</ul></section>";
  }
  return (
    '<article class="detail">' +
    '<p><a class="back" href="#/">← Back to all deals</a></p>' +
    '<div class="card-top">' + verdictBadge(deal.verdict) +
    '<span class="off">−' + off + "%</span></div>" +
    "<h2>" + deal.title + "</h2>" +
    '<p class="meta">' + deal.category + " · " + deal.store + "</p>" +
    '<p class="prices big"><span class="price">' + money(deal.price) + '</span> ' +
    '<span class="was">' + money(deal.was) + "</span></p>" +
    '<p class="save">You save ' + money(saved) + " (" + off + "% off)</p>" +
    "<h3>Is it really a deal?</h3>" +
    '<p class="evidence">' + deal.evidence + "</p>" +
    (deal.note ? '<p class="note">Note: ' + deal.note + "</p>" : "") +
    "<h3>How this price was checked</h3>" +
    '<p class="checked">Price checked ' + checkedLabel(deal.checked) + ".</p>" +
    '<p class="source">Source: ' + deal.source + ".</p>" +
    compare +
    '<p><a class="btn-store" href="' + deal.url + '" target="_blank" rel="noopener">View at ' + deal.store + " ↗</a></p>" +
    "</article>"
  );
}

export function emptyState() {
  return '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
}
