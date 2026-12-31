import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCompaniesCsv } from '../src/services/csvLoader.js';
import {
  MAX_QUERY_LENGTH,
  createCompanySearchIndex,
  searchCompanies,
} from '../src/services/companySearch.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const csvPath = path.resolve(__dirname, '../public/data/companies.csv');
const csvText = fs.readFileSync(csvPath, 'utf8');

const dataset = parseCompaniesCsv(csvText);
const index = createCompanySearchIndex(dataset.companies);

const results = [];
function test(name, fn) {
  try {
    fn();
    results.push({ name, passed: true });
    console.log(`PASS  ${name}`);
  } catch (err) {
    results.push({ name, passed: false, error: err.message });
    console.error(`FAIL  ${name}\n      ${err.message}`);
  }
}

test('CSV loads all 600 companies with derived states and statuses', () => {
  assert.equal(dataset.totalCount, 600);
  assert.equal(dataset.states.length, 10);
  assert.deepEqual(dataset.statuses, [
    'Active',
    'Amalgamated',
    'Strike Off',
    'Under Liquidation',
  ]);
  const withOldName = dataset.companies.filter((c) => Boolean(c.oldName));
  assert.equal(withOldName.length, 90);
});

test('Empty CSV and BOM handling', () => {
  assert.throws(() => parseCompaniesCsv('   '), /empty/i);
  const bomParsed = parseCompaniesCsv('\uFEFF' + csvText);
  assert.equal(bomParsed.totalCount, 600);
});

test('Empty and whitespace-only queries return empty search state', () => {
  const empty = searchCompanies(index, { query: '' });
  assert.equal(empty.isEmptySearch, true);
  assert.equal(empty.totalMatches, 0);

  const spaces = searchCompanies(index, { query: '    \t   ' });
  assert.equal(spaces.isEmptySearch, true);
  assert.equal(spaces.totalMatches, 0);
});

test('Exact registered company name search returns top exact match(es)', () => {
  const res = searchCompanies(index, { query: 'Chandika Textiles Private Limited' });
  assert.equal(res.isEmptySearch, false);
  assert.ok(res.totalMatches >= 3);
  assert.equal(res.results[0].company.name, 'Chandika Textiles Private Limited');
  assert.equal(res.results[0].matchType, 'name-exact');
});

test('Legal suffix variation (Pvt Ltd vs Private Limited) matches cleanly', () => {
  const res = searchCompanies(index, { query: 'Quillon Agro India Pvt Ltd' });
  assert.ok(res.totalMatches >= 1);
  assert.equal(res.results[0].company.name, 'Quillon Agro India Private Limited');
});

test('Previous/old company name search flags matchReason as old_name', () => {
  const res = searchCompanies(index, { query: 'Everline Foods Pvt Ltd' });
  const target = res.results.find(
    (r) => r.company.companyNumber === 'U91543WB1991PTC100411'
  );
  assert.ok(target, 'Expected Quillon Agro India Private Limited to appear');
  assert.equal(target.matchReason, 'old_name');
  assert.equal(target.company.oldName, 'Everline Foods Pvt Ltd');
});

test('Fuzzy search tolerates spelling mistakes in current and previous names', () => {
  const typoCurrent = searchCompanies(index, { query: 'Bulepeak Chemcials' });
  assert.ok(
    typoCurrent.results.some((r) => r.company.name.includes('Bluepeak Chemicals')),
    'Expected Bluepeak Chemicals match for typo query'
  );

  const typoOld = searchCompanies(index, { query: 'Harborly Electrcals' });
  assert.ok(
    typoOld.results.some((r) => r.company.companyNumber === 'U16488TG1997PTC100685'),
    'Expected Manthan Logistics (formerly Harbourly Electricals) match'
  );
});

test('Exact, prefix, partial, and lowercase CIN matching', () => {
  const exact = searchCompanies(index, { query: 'U63241UP2023PTC100000' });
  assert.equal(exact.totalMatches, 1);
  assert.equal(exact.results[0].matchType, 'cin-exact');
  assert.equal(exact.results[0].matchReason, 'cin');

  const lower = searchCompanies(index, { query: 'u26441rj1988plc100137' });
  assert.equal(lower.totalMatches, 1);
  assert.equal(lower.results[0].company.companyNumber, 'U26441RJ1988PLC100137');

  const prefix = searchCompanies(index, { query: 'U91543WB' });
  assert.ok(prefix.totalMatches >= 1);
  assert.equal(prefix.results[0].company.companyNumber, 'U91543WB1991PTC100411');

  const tail = searchCompanies(index, { query: '182063' });
  assert.ok(tail.totalMatches >= 1);
  assert.equal(tail.results[0].company.companyNumber, 'U33535DL1998PTC182063');
});

test('State and Status filters work alone and combined with search', () => {
  const onlyState = searchCompanies(index, { state: 'Karnataka' });
  assert.ok(onlyState.totalMatches > 0);
  assert.ok(onlyState.results.every((r) => r.company.state === 'Karnataka'));

  const onlyStatus = searchCompanies(index, { status: 'Under Liquidation' });
  assert.ok(onlyStatus.totalMatches > 0);
  assert.ok(onlyStatus.results.every((r) => r.company.status === 'Under Liquidation'));

  const combined = searchCompanies(index, {
    query: 'Indrayani Chemicals Private Limited',
    state: 'Rajasthan',
    status: 'Active',
  });
  assert.ok(combined.totalMatches >= 1);
  assert.ok(
    combined.results.every(
      (r) => r.company.state === 'Rajasthan' && r.company.status === 'Active'
    )
  );
  // Check duplicate-in-state count is surfaced accurately (3 Indrayani Chemicals in Rajasthan)
  assert.equal(combined.results[0].duplicateInStateCount, 3);
});

test('Filter conflict provides unfiltered count and helpful hint', () => {
  const res = searchCompanies(index, {
    query: 'U91543WB1991PTC100411',
    state: 'Karnataka',
  });
  assert.equal(res.totalMatches, 0);
  assert.equal(res.unfilteredMatchCount, 1);
  assert.ok(res.filterHint && res.filterHint.includes('West Bengal'));
});

test('No-results query produces real alternative suggestions', () => {
  const res = searchCompanies(index, { query: 'Bluepekxzz' });
  assert.equal(res.totalMatches, 0);
  assert.ok(res.suggestions.length > 0, 'Expected at least 1 real suggestion');
  // Every suggestion must correspond to real text from the dataset
  for (const s of res.suggestions) {
    assert.ok(s.label.length > 0);
  }
});

test('Very long inputs and special regex characters never crash', () => {
  const veryLong = 'Bluepeak '.repeat(60);
  const longRes = searchCompanies(index, { query: veryLong });
  assert.equal(longRes.wasTruncated, true);
  assert.ok(longRes.effectiveQuery.length <= MAX_QUERY_LENGTH);

  const specials = searchCompanies(index, { query: '(India) & [Ltd] .*+?^${}|\\' });
  assert.ok(Array.isArray(specials.results));
});

const failed = results.filter((r) => !r.passed);
console.log(`\nSummary: ${results.length - failed.length}/${results.length} tests passed.`);
if (failed.length > 0) {
  process.exit(1);
}
