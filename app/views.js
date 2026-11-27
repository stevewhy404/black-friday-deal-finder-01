// HTML templates for the deal list and the deal detail page. Every value is
// escaped before it goes into the page. No network is fetched here: the data is
// already in data.js.

import { deals, VERDICTS } from "./data.js";
import { escape, usd, percentOff, savings, checkedDay } from "./format.js";

export function verdictPill(d) {
  return `<span class="verdict verdict-${d.verdict}">${escape(VERDICTS[d.verdict])}</span>`;
}

export function card(d) {
  return `<article class="card">
  <p class="meta"><span>${escape(d.category)}</span> · <span>${escape(d.store)}</span></p>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(savings(d))}</p>
  <p>${verdictPill(d)}</p>
  <p><a class="buy" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function cards(list) {
  if (list.length === 0) return '<p class="empty">No deal matches those filters. Clear the search or pick another category.</p>';
  return list.map(card).join("");
}

export function statsLine(list) {
  const total = list.reduce((s, d) => s + savings(d), 0);
  const lows = list.filter((d) => d.verdict === "new-low").length;
  return `<p class="stats"><strong>${list.length}</strong> deals · <strong>${lows}</strong> at new lows · <strong>${usd(total)}</strong> total savings · prices checked 27 Nov 2026</p>`;
}

export function listPage(list) {
  return `${statsLine(list)}
<div class="grid">${cards(list)}</div>`;
}

export function detailPage(d) {
  const also = (d.alsoAt || [])
    .map((a) => `<li>${escape(a.store)}: <strong>${usd(a.price)}</strong></li>`)
    .join("");
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="meta"><span>${escape(d.category)}</span> · <span>${escape(d.store)}</span></p>
  <h1>${escape(d.title)}</h1>
  <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(savings(d))} off the usual price.</p>
  <p>${verdictPill(d)} <span class="note">${escape(d.note)}</span></p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Price checked</dt><dd>${checkedDay(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
    ${also ? `<dt>Also at</dt><dd><ul>${also}</ul></dd>` : ""}
  </dl>
  <p><a class="buy" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} ↗</a></p>
  <p class="fine">Prices move during Black Friday week; check the price at the store before you buy.</p>
</article>`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

export { deals };
