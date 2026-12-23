const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = readFileSync(path.join(__dirname, '../../assets/lighthouse.js'), 'utf8');
function setup(cards) {
  const make = (hidden = false, value = '') => ({
    hidden, value, textContent: '', handlers: {},
    addEventListener(name, callback) { this.handlers[name] = callback; }
  });
  const controls = make(true), empty = make(false), count = make(true);
  const search = make(), category = make(false, 'all');
  const items = {
    'archive-list': { querySelectorAll: () => cards },
    'archive-controls': controls, 'archive-empty': empty,
    'archive-count': count, 'archive-search': search, 'archive-category': category
  };
  vm.runInNewContext(source, { document: { getElementById: id => items[id] } });
  return { controls, empty, count, search, category };
}
const card = (cat, title) => ({ dataset: { category: cat }, textContent: title, hidden: false });
test('empty archive keeps honest empty state; no inert filters', () => {
  const state = setup([]);
  assert.equal(state.empty.hidden, false);
  assert.equal(state.controls.hidden, true);
  assert.equal(state.count.hidden, true);
});
test('populated archive enables filters and count', () => {
  const cards = [card('daily', 'Fictional sample 2026-12-22'), card('malware', 'Synthetic endpoint report')];
  const state = setup(cards);
  assert.equal(state.empty.hidden, true);
  assert.equal(state.controls.hidden, false);
  assert.equal(state.count.textContent, '2 of 2 briefings');
});
test('case-insensitive keyword, category and no-results behavior', () => {
  const cards = [card('daily', 'Fictional sample 2026-12-22'), card('malware', 'Synthetic endpoint report')];
  const state = setup(cards);
  state.search.value = 'SYNTHETIC endpoint';
  state.search.handlers.input();
  assert.deepEqual(cards.map(c => c.hidden), [true, false]);
  assert.equal(state.count.textContent, '1 of 2 briefings');
  state.category.value = 'daily';
  state.category.handlers.change();
  assert.equal(state.count.textContent, 'No matching briefings.');
  assert.deepEqual(cards.map(c => c.hidden), [true, true]);
  state.search.value = '';
  state.category.value = 'all';
  state.search.handlers.input();
  assert.deepEqual(cards.map(c => c.hidden), [false, false]);
});
