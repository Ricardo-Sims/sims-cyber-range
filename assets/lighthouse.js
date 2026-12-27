// Lightweight progressive enhancement: only reads existing public archive cards.
(function () {
  'use strict';
  const list = document.getElementById('archive-list');
  const controls = document.getElementById('archive-controls');
  const empty = document.getElementById('archive-empty');
  const count = document.getElementById('archive-count');
  const search = document.getElementById('archive-search');
  const category = document.getElementById('archive-category');
  if (!list || !controls || !count || !search || !category) return;
  const label = list.dataset?.archiveLabel || 'briefings';
  const cards = Array.from(list.querySelectorAll('article[data-category]'));
  if (!cards.length) return;
  if (empty) empty.hidden = true;
  controls.hidden = false;
  count.hidden = false;
  function filter() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const card of cards) {
      const text = (card.textContent + ' ' + card.dataset.category).toLowerCase();
      const matches = terms.every(term => text.includes(term)) &&
        (category.value === 'all' || card.dataset.category === category.value);
      card.hidden = !matches;
      if (matches) visible += 1;
    }
    count.textContent = visible === 0 ? 'No matching ' + label + '.' :
      visible + ' of ' + cards.length + ' ' + label;
  }
  search.addEventListener('input', filter);
  category.addEventListener('change', filter);
  filter();
}());
