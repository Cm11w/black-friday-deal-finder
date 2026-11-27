// Filtering and sorting for the deal board. Pure functions over the deals
// array: each takes the full list and a criteria object and returns a new
// list, so the board can re-render without touching the data.

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedOf(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function filterDeals(list, criteria) {
  const query = (criteria.query || "").trim().toLowerCase();
  return list.filter((deal) => {
    if (criteria.category && criteria.category !== "All" && deal.category !== criteria.category) return false;
    if (criteria.store && criteria.store !== "All" && deal.store !== criteria.store) return false;
    if (criteria.minDiscount && discountOf(deal) < criteria.minDiscount) return false;
    if (criteria.verdict && criteria.verdict !== "All" && deal.verdict !== criteria.verdict) return false;
    if (query) {
      const hay = (deal.title + " " + deal.store + " " + deal.category).toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export function sortDeals(list, mode) {
  const copy = list.slice();
  if (mode === "discount") return copy.sort((a, b) => discountOf(b) - discountOf(a));
  if (mode === "saving") return copy.sort((a, b) => savedOf(b) - savedOf(a));
  if (mode === "price-low") return copy.sort((a, b) => a.price - b.price);
  if (mode === "price-high") return copy.sort((a, b) => b.price - a.price);
  return copy.sort((a, b) => discountOf(b) - discountOf(a));
}

export function uniqueValues(list, key) {
  return Array.from(new Set(list.map((deal) => deal[key]))).sort();
}

export function totals(list) {
  const savings = list.reduce((sum, deal) => sum + savedOf(deal), 0);
  const avgDiscount = list.length
    ? Math.round(list.reduce((sum, deal) => sum + discountOf(deal), 0) / list.length)
    : 0;
  return { count: list.length, savings: Math.round(savings), avgDiscount };
}
