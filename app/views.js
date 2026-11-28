// HTML for the Bargain Beacon pages, built from the deal data in deals.js.
// Every value is escaped before it goes into the page, so a deal's text can
// never break the markup. Prices are formatted from the numbers in the data,
// and the discount is always computed from price and was, never typed in.

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saved = (d) => d.was - d.price;
export const checkDay = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

export const VERDICTS = {
  'new-low': { label: 'New low', hint: 'Lowest price the source reports' },
  strong: { label: 'Strong deal', hint: 'A deep cut on a current product' },
  routine: { label: 'Routine sale', hint: 'A small cut, or a price seen often' },
};

export function verdictBadge(d) {
  const v = VERDICTS[d.verdict] || VERDICTS.routine;
  return `<span class="verdict verdict-${escape(d.verdict)}" title="${escape(v.hint)}">${escape(v.label)}</span>`;
}

export function dealCard(d) {
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span>${verdictBadge(d)}</div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="category">${escape(d.category)}</p>
  <p class="prices"><span class="price">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="checked">Checked ${checkDay(d.checked)}</p>
  <p class="card-actions"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function dealRows(deals) {
  if (deals.length === 0) {
    return '<p class="empty">No deal matches those filters. Try clearing the search or lowering the minimum discount.</p>';
  }
  return `<div class="grid">${deals.map(dealCard).join('')}</div>`;
}

export function dealPage(d, others) {
  const same = others.filter((o) => o.id !== d.id && o.title === d.title);
  const compare =
    same.length === 0
      ? ''
      : `<section class="compare"><h2>Same product at other stores</h2>
<ul>${same
        .map(
          (o) =>
            `<li><a href="#/deal/${encodeURIComponent(o.id)}">${escape(o.store)}</a> &mdash; ${usd(o.price)} <s>${usd(o.was)}</s> (${percentOff(o)}% off)</li>`,
        )
        .join('')}</ul></section>`;
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span>${verdictBadge(d)}</div>
  <h1>${escape(d.title)}</h1>
  <p class="category">${escape(d.category)}</p>
  <p class="prices big"><span class="price">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))} off the usual price.</p>
  <p class="note">${escape(d.note)}</p>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Price checked</dt><dd>${checkDay(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
    <dt>Verdict</dt><dd>${escape(VERDICTS[d.verdict].label)} &mdash; ${escape(VERDICTS[d.verdict].hint)}</dd>
  </dl>
  <p><a class="btn big" href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} &rarr;</a></p>
</article>
${compare}`;
}

export function missingPage() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
