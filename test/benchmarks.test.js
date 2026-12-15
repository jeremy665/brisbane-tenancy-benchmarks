import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BENCHMARKS,
  getHeadlineSummary,
  filterAgencies,
  filterOperators,
  getSuburbsByRegion,
} from '../src/index.js';

test('dataset holds exact v1.3.1 counts (42 agencies, 72 operators, 29 suburbs)', () => {
  const s = getHeadlineSummary();
  assert.equal(s.agenciesAudited, 42);
  assert.equal(s.operatorsAudited, 72);
  assert.equal(s.suburbsIndexed, 29);
  assert.equal(s.pmHighlights.omitForm14aPct, 83);
  assert.equal(s.pmHighlights.omit3DayRulePct, 81);
  assert.equal(s.transparencyHighlights.omitUpfrontFullPricePct, 56);
  assert.equal(s.transparencyHighlights.omitGstClarityPct, 83);
});

test('filterAgencies and filterOperators return valid subsets', () => {
  const blanket = filterAgencies({ carpetMode: 'blanket_all_leases' });
  assert.equal(blanket.length, 8);
  const abnSites = filterOperators({ publishesAbn: true });
  assert.equal(abnSites.length, 10);
});

test('getSuburbsByRegion filters Greater Brisbane suburbs cleanly', () => {
  const all = getSuburbsByRegion();
  assert.equal(all.length, 29);
  const north = getSuburbsByRegion('northside');
  assert.ok(north.length >= 3);
  assert.ok(BENCHMARKS.geography.regionalHubs.length === 4);
});
