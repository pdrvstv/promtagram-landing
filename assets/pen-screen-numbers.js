(() => {
  'use strict';
  // Count visible top-level screens only. Keep card, gallery and form counters independent.
  const home = document.body.classList.contains('reference-home');
  const labelSelector = [
    '.chapter-mark', '.ptg-hero-kicker', '.ptg-menu-kicker', '.ptg-stats-eyebrow',
    '.ptg-product-heading .ptg-product-kicker', '.ptg-photobank-kicker',
    '.eyebrow', '.scene-kicker', '.ptg-auto-screen-label'
  ].join(',');
  const format = n => String(n).padStart(2, '0');
  const put = (el, value) => {
    if (el && el.textContent !== value) el.textContent = value;
  };
  const style = document.createElement('style');
  style.textContent = [
    '.ptg-screen-index,.ptg-menu-num,.chapter-mark[data-indexed]{font-family:Arial,sans-serif!important;font-weight:700!important;font-style:normal!important;font-variant-numeric:tabular-nums!important;letter-spacing:.035em!important;white-space:nowrap}',
    '.ptg-screen-index{font-size:max(13px,1em);line-height:1.25}',
    '.ptg-screen-label{display:block!important;white-space:normal!important;overflow-wrap:anywhere}',
    '.ptg-auto-screen-label{margin-bottom:12px}',
    '.chapter-mark[data-indexed]{font-size:clamp(14px,1.3vw,19px);align-self:center}',
    '.ptg-menu-num{font-size:14px!important}'
  ].join('\n');
  document.head.append(style);

  function numberScreen(section, number, total) {
    section.dataset.ptgScreenNumber = number;
    let label = section.querySelector(labelSelector);
    if (!label) {
      label = document.createElement('div');
      label.className = 'ptg-auto-screen-label';
      (section.querySelector('.wrap,.closing-content') || section).prepend(label);
    }
    if (label.matches('.chapter-mark')) {
      label.dataset.indexed = '';
      put(label, number + ' / ' + total);
      return;
    }
    let index = label.querySelector(':scope > .ptg-screen-index');
    if (!index) {
      label.classList.add('ptg-screen-label');
      const first = label.firstChild;
      if (first?.nodeType === 3) first.data = first.data.replace(/^\s*\d+\s*\/\s*/, '');
      index = document.createElement('span');
      index.className = 'ptg-screen-index';
      if (label.textContent.trim()) label.prepend(index, ' / ');
      else label.prepend(index);
    }
    put(index, number);
  }

  function syncMenu(numbers) {
    const grid = document.querySelector('.ptg-square-grid');
    if (!grid) return;
    const tiles = Array.from(grid.querySelectorAll('.ptg-menu-tile'));
    const rank = a => numbers.get(a.hash.slice(1)) || Infinity;
    for (const tile of tiles) {
      const n = rank(tile);
      put(tile.querySelector('.ptg-menu-num'), Number.isFinite(n) ? format(n) : '');
    }
    const sorted = tiles.slice().sort((a,b) => rank(a) - rank(b));
    if (sorted.some((tile,i) => tile !== tiles[i])) grid.append(...sorted);
  }

  function apply() {
    const sections = Array.from(document.querySelectorAll(home ? 'main > section' : 'section'))
      .filter(s => !s.parentElement.closest('section') && !s.hidden &&
        s.getClientRects().length && getComputedStyle(s).visibility !== 'hidden');
    const numbers = new Map();
    sections.forEach((s,i) => {
      numberScreen(s, format(i+1), format(sections.length));
      if (s.id) numbers.set(s.id, i+1);
    });
    if (home) syncMenu(numbers);
  }

  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; apply(); });
  }
  window.ptgRenumberScreens = apply;
  function start() {
    apply();
    const observer = new MutationObserver(records => {
      if (records.some(r => r.target.matches?.('main,body,.ptg-square-grid,section') ||
          [...r.addedNodes].some(n => n.nodeType === 1 &&
            (n.matches(labelSelector) || n.querySelector(labelSelector))))) schedule();
    });
    observer.observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:['hidden']});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
  window.addEventListener('load', schedule, {once:true});
  window.addEventListener('resize', schedule, {passive:true});
})();