const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = readFileSync(path.join(__dirname, '../../assets/lighthouse.js'), 'utf8');
function setup(cards, label) {
  const make = (hidden = false, value = '') => ({
    hidden, value, textContent: '', handlers: {},
    addEventListener(name, callback) { this.handlers[name] = callback; }
  });
  const controls = make(true), empty = make(false), count = make(true);
  const search = make(), category = make(false, 'all');
  const items = {
    'archive-list': { dataset: { archiveLabel: label }, querySelectorAll: () => cards },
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
test('research archive searches case IDs, hidden summary text and category, then resets', () => {
  const cards = [card('firewall','SCR-SOC-002 WAF telemetry'),card('iot','SCR-IOT-001 bird feeder STUN'),
    card('iot','SCR-IOT-002 Ring doorbell TLS signatures'),card('iot','SCR-IOT-003 Roku access control')];
  const state = setup(cards, 'investigations');
  assert.equal(state.count.textContent,'4 of 4 investigations');
  state.search.value = 'SCR-IOT-002 TLS';
  state.search.handlers.input();
  assert.deepEqual(cards.map(c => c.hidden),[true,true,false,true]);
  assert.equal(state.count.textContent,'1 of 4 investigations');
  state.category.value = 'firewall';
  state.category.handlers.change();
  assert.equal(state.count.textContent,'No matching investigations.');
  state.search.value = '';
  state.category.value = 'iot';
  state.search.handlers.input();
  assert.equal(state.count.textContent,'3 of 4 investigations');
  state.category.value = 'all';
  state.category.handlers.change();
  assert.deepEqual(cards.map(c => c.hidden),[false,false,false,false]);
});

test('laboratory archive matches case ID, date and keyword, category and reset', () => {
  const cards = [card('soc', 'SCR-DFIR-001 Completed December 10, 2026 Operation Integrity Watch'),
                 card('integrity', 'SCR-SEC-LAB-001 Completed December 9, 2026 Cryptographic integrity PowerShell'),
                 card('soc', 'SCR-SOC-001 Completed December 8, 2026 Ransomware investigation SMB')];
  const state = setup(cards, 'laboratories');
  assert.equal(state.count.textContent, '3 of 3 laboratories');
  state.search.value = 'SCR-SEC-LAB-001 powershell';
  state.search.handlers.input();
  assert.deepEqual(cards.map(c => c.hidden), [true, false, true]);
  assert.equal(state.count.textContent, '1 of 3 laboratories');
  state.category.value = 'soc';
  state.category.handlers.change();
  assert.equal(state.count.textContent, 'No matching laboratories.');
  state.search.value = 'December 8';
  state.search.handlers.input();
  assert.deepEqual(cards.map(c => c.hidden), [true, true, false]);
  state.search.value = 'SCR-DFIR-001 integrity';
  state.search.handlers.input();
  assert.deepEqual(cards.map(c => c.hidden), [false, true, true]);
  state.search.value = '';
  state.category.value = 'all';
  state.category.handlers.change();
  assert.deepEqual(cards.map(c => c.hidden), [false, false, false]);
  assert.equal(state.count.textContent, '3 of 3 laboratories');
});
