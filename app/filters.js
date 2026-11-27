// Filtering and sorting for the deal list. Pure functions over the deals array:
// search text, category, store, minimum discount, and the sort order.

import { percentOff, savings } from "./format.js";

export function applyFilters(all, { query, category, store, minOff, sort }) {
  const q = query.trim().toLowerCase();
  let list = all.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)) return false;
    if (category !== "All" && d.category !== category) return false;
    if (store !== "All" && d.store !== store) return false;
    if (minOff > 0 && percentOff(d) < minOff) return false;
    return true;
  });
  const by = {
    discount: (a, b) => percentOff(b) - percentOff(a),
    savings: (a, b) => savings(b) - savings(a),
    price: (a, b) => a.price - b.price,
    lows: (a, b) => (a.verdict === "new-low" ? 0 : 1) - (b.verdict === "new-low" ? 0 : 1) || percentOff(b) - percentOff(a),
  }[sort] || ((a, b) => percentOff(b) - percentOff(a));
  return [...list].sort(by);
}
