// Bargain Beacon: the deal finder itself.
//
//   #/            the board: search, category / store / discount filters, sort
//   #/deal/<id>   one deal, with the same product at other stores
//
// Search, filters and sort all run in the page from the data in deals.js, so
// the finder works with no network at all. window.__shotReady is false while
// a page renders and true once it is on screen, so a screenshot script knows
// when to capture.

import { deals } from './deals.js';
import { dealPage, dealRows, missingPage, percentOff, saved } from './views.js';

const app = document.getElementById('app');

const categories = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();

function option(value, label) {
  return `<option value="${value}">${label}</option>`;
}

function filtersHtml() {
  return `<section class="filters" aria-label="Find a deal">
  <label class="search">Search
    <input id="q" type="search" placeholder="Try &ldquo;AirPods&rdquo;, &ldquo;TV&rdquo;, &ldquo;LEGO&rdquo;&hellip;" autocomplete="off">
  </label>
  <label>Category
    <select id="category"><option value="">All categories</option>${categories.map((c) => option(c, c)).join('')}</select>
  </label>
  <label>Store
    <select id="store"><option value="">All stores</option>${stores.map((s) => option(s, s)).join('')}</select>
  </label>
  <label>Discount
    <select id="minoff">
      <option value="0">Any discount</option>
      <option value="25">25% off or more</option>
      <option value="40" selected>40% off or more</option>
      <option value="50">50% off or more</option>
      <option value="60">60% off or more</option>
    </select>
  </label>
  <label>Sort
    <select id="sort">
      <option value="off">Biggest discount first</option>
      <option value="saved">Biggest saving first</option>
      <option value="price">Lowest price first</option>
      <option value="newlow">New lows first</option>
    </select>
  </label>
</section>`;
}

function readState() {
  return {
    q: (document.getElementById('q')?.value ?? '').trim().toLowerCase(),
    category: document.getElementById('category')?.value ?? '',
    store: document.getElementById('store')?.value ?? '',
    minoff: Number(document.getElementById('minoff')?.value ?? 0),
    sort: document.getElementById('sort')?.value ?? 'off',
  };
}

function applyFilters(state) {
  let shown = deals.filter((d) => {
    if (state.q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(state.q)) return false;
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (percentOff(d) < state.minoff) return false;
    return true;
  });
  const rank = { 'new-low': 0, strong: 1, routine: 2 };
  if (state.sort === 'saved') shown.sort((a, b) => saved(b) - saved(a));
  else if (state.sort === 'price') shown.sort((a, b) => a.price - b.price);
  else if (state.sort === 'newlow') shown.sort((a, b) => rank[a.verdict] - rank[b.verdict] || percentOff(b) - percentOff(a));
  else shown.sort((a, b) => percentOff(b) - percentOff(a));
  return shown;
}

function renderBoard() {
  document.title = 'Bargain Beacon — Black Friday Deal Finder';
  app.innerHTML = `<h1>Black Friday deals worth your money</h1>
<p class="lede">${deals.length} checked deals from ${stores.length} stores. Every price was read in a deals source that names the store, on 28 Nov 2026, and every card says whether it is really a deal.</p>
${filtersHtml()}
<p id="count" class="count" aria-live="polite"></p>
<div id="results"></div>`;
  const rerender = () => {
    const state = readState();
    const shown = applyFilters(state);
    const box = document.getElementById('results');
    const counter = document.getElementById('count');
    box.innerHTML = dealRows(shown);
    counter.textContent = `Showing ${shown.length} of ${deals.length} deals`;
  };
  for (const id of ['q', 'category', 'store', 'minoff', 'sort']) {
    document.getElementById(id).addEventListener('input', rerender);
  }
  rerender();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Bargain Beacon`;
    app.innerHTML = found ? dealPage(found, deals) : missingPage();
  } else {
    renderBoard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
