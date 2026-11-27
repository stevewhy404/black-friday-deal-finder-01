// Bootstrap: hash routing (#/ list, #/cat/<category> filtered list,
// #/sort/<key> sorted list, #/deal/<id> detail), the search box and the
// filter controls. window.__shotReady is false while a page renders and true
// once it is on screen, so a screenshot script knows when to capture.

import { deals, CATEGORIES, STORES } from "./data.js";
import { listPage, detailPage, missingPage } from "./views.js";
import { applyFilters } from "./filters.js";
import { escape } from "./format.js";

const app = document.getElementById("app");
const state = { query: "", category: "All", store: "All", minOff: 0, sort: "discount" };

function current() {
  return applyFilters(deals, state);
}

function sel(value, currentValue) {
  return value === currentValue ? " selected" : "";
}

function renderList() {
  document.title = "Deal Scout — Black Friday 2026";
  app.innerHTML = `
    <form id="controls" onsubmit="return false">
      <label>Search <input id="q" type="search" placeholder="TV, AirPods, LEGO…" value="${escape(state.query)}"></label>
      <label>Category
        <select id="cat">
          <option${sel("All", state.category)}>All</option>
          ${CATEGORIES.map((c) => `<option${sel(c, state.category)}>${c}</option>`).join("")}
        </select>
      </label>
      <label>Store
        <select id="store">
          <option${sel("All", state.store)}>All</option>
          ${STORES.map((s) => `<option${sel(s, state.store)}>${s}</option>`).join("")}
        </select>
      </label>
      <label>Discount
        <select id="minoff">
          <option value="0"${sel("0", String(state.minOff))}>Any discount</option>
          <option value="25"${sel("25", String(state.minOff))}>25% off or more</option>
          <option value="40"${sel("40", String(state.minOff))}>40% off or more</option>
          <option value="50"${sel("50", String(state.minOff))}>50% off or more</option>
        </select>
      </label>
      <label>Sort
        <select id="sort">
          <option value="discount"${sel("discount", state.sort)}>Biggest discount</option>
          <option value="savings"${sel("savings", state.sort)}>Biggest saving</option>
          <option value="price"${sel("price", state.sort)}>Lowest price</option>
          <option value="lows"${sel("lows", state.sort)}>New lows first</option>
        </select>
      </label>
    </form>
    <div id="results">${listPage(current())}</div>`;
  const rerender = () => {
    document.getElementById("results").innerHTML = listPage(current());
  };
  document.getElementById("q").addEventListener("input", (e) => {
    state.query = e.target.value;
    rerender();
  });
  document.getElementById("cat").addEventListener("change", (e) => {
    state.category = e.target.value;
    rerender();
  });
  document.getElementById("store").addEventListener("change", (e) => {
    state.store = e.target.value;
    rerender();
  });
  document.getElementById("minoff").addEventListener("change", (e) => {
    state.minOff = Number(e.target.value);
    rerender();
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    rerender();
  });
}

function render() {
  window.__shotReady = false;
  const dealMatch = location.hash.match(/^#\/deal\/([^/?]+)/);
  const catMatch = location.hash.match(/^#\/cat\/([^/?]+)/);
  const sortMatch = location.hash.match(/^#\/sort\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Scout`;
    app.innerHTML = found ? detailPage(found) : missingPage();
  } else {
    if (catMatch) state.category = decodeURIComponent(catMatch[1]);
    if (sortMatch) state.sort = decodeURIComponent(sortMatch[1]);
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
