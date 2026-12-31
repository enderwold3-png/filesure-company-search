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

test('All 600 registered company names rank themselves #1', () => {
  for (const company of dataset.companies) {
    const res = searchCompanies(index, { query: company.name });
    assert.ok(res.totalMatches >= 1, `No match for ${company.name}`);
    assert.equal(
      res.results[0].company.name,
      company.name,
      `Expected ${company.name} first, got ${res.results[0].company.name}`
    );
    assert.equal(res.results[0].matchType, 'name-exact');
  }
});

test('All 90 previous company names are found and ranked after exact registered names', () => {
  const registeredCoreSet = new Set(dataset.companies.map((c) => c.coreName));

  for (const company of dataset.companies) {
    if (!company.oldName) continue;
    const res = searchCompanies(index, { query: company.oldName });
    const match = res.results.find((r) => r.company.id === company.id);
    assert.ok(match, `Missing old-name match for ${company.oldName}`);
    assert.ok(
      match.matchReason === 'old_name' || match.matchReason === 'both',
      `Expected old_name/both for ${company.oldName}, got ${match.matchReason}`
    );
    assert.equal(match.matchType, 'old-name-exact');

    // If no company in the dataset has this exact core name as its current registered name,
    // the top result must be an exact previous-name match for this old name.
    if (!registeredCoreSet.has(company.coreOldNames[0])) {
      assert.equal(
        res.results[0].matchType,
        'old-name-exact',
        `Expected old-name-exact first for unique old name ${company.oldName}`
      );
      assert.ok(
        res.results[0].company.oldNames.includes(company.oldName),
        `Expected top result to have old name ${company.oldName}`
      );
    } else {
      // Otherwise exact registered-name matches must come before old-name matches
      assert.equal(res.results[0].matchType, 'name-exact');
    }
  }
});

test('All 600 CIN numbers return an exact single match', () => {
  for (const company of dataset.companies) {
    const res = searchCompanies(index, { query: company.companyNumber });
    assert.equal(res.totalMatches, 1, `Expected 1 result for CIN ${company.companyNumber}`);
    assert.equal(res.results[0].company.companyNumber, company.companyNumber);
    assert.equal(res.results[0].matchType, 'cin-exact');
    assert.equal(res.results[0].matchReason, 'cin');
  }
});

test('Regression: Everline test suite (exactness, ranking, and zero unrelated noise)', () => {
  const q1 = searchCompanies(index, { query: 'Everline Foods Pvt Ltd' });
  assert.equal(q1.totalMatches, 1);
  assert.equal(q1.results[0].company.name, 'Quillon Agro India Private Limited');
  assert.equal(q1.results[0].matchType, 'old-name-exact');
  assert.equal(q1.results[0].matchReason, 'old_name');

  const q2 = searchCompanies(index, { query: 'Everline Foods Private Limited' });
  assert.equal(q2.totalMatches, 1);
  assert.equal(q2.results[0].company.name, 'Quillon Agro India Private Limited');
  assert.equal(q2.results[0].matchType, 'old-name-exact');

  const q3 = searchCompanies(index, { query: 'Everline Foods' });
  assert.equal(q3.totalMatches, 1);
  assert.equal(q3.results[0].company.name, 'Quillon Agro India Private Limited');

  const q4 = searchCompanies(index, { query: 'Everline' });
  assert.equal(q4.totalMatches, 27);
  assert.ok(
    q4.results.every(
      (r) =>
        r.company.coreName.includes('everline') ||
        r.company.coreOldNames.some((o) => o.includes('everline'))
    ),
    'All Everline results must genuinely contain Everline'
  );
  // Registered Everline companies must rank before old-name-only Everline companies
  const firstOldOnlyIdx = q4.results.findIndex((r) => r.matchReason === 'old_name');
  const lastNameIdx = q4.results.findLastIndex((r) => r.matchReason === 'name');
  if (firstOldOnlyIdx !== -1 && lastNameIdx !== -1) {
    assert.ok(lastNameIdx < firstOldOnlyIdx);
  }

  const q5 = searchCompanies(index, { query: 'Everline Food' });
  assert.equal(q5.totalMatches, 1);
  assert.equal(q5.results[0].company.name, 'Quillon Agro India Private Limited');
});

test('Legal suffix, case, whitespace, and punctuation normalization', () => {
  const variants = [
    '  EVERLINE - FOODS (PVT.) LTD. ',
    'everline foods private limited',
    'Everline Foods LLP',
    'Everline Foods Ltd',
  ];
  for (const variant of variants) {
    const res = searchCompanies(index, { query: variant });
    assert.equal(res.totalMatches, 1, `Expected 1 result for "${variant}"`);
    assert.equal(res.results[0].company.name, 'Quillon Agro India Private Limited');
  }

  const parens = searchCompanies(index, { query: 'Girnar Infra India Limited' });
  assert.ok(
    parens.results.some((r) => r.company.name === 'Girnar Infra (India) Limited')
  );
});

test('Fuzzy search tolerates typos, swaps, missing, and extra letters without unrelated noise', () => {
  const swapped = searchCompanies(index, { query: 'Bulepeak Chemcials' });
  assert.ok(swapped.totalMatches >= 1 && swapped.totalMatches <= 10);
  assert.equal(swapped.results[0].company.name, 'Bluepeak Chemicals Private Limited');

  const missing = searchCompanies(index, { query: 'Harborly Electrcals' });
  assert.ok(
    missing.results.some((r) => r.company.companyNumber === 'U16488TG1997PTC100685')
  );
  assert.ok(missing.totalMatches <= 15);

  const extra = searchCompanies(index, { query: 'Chandiika Textiless' });
  assert.ok(
    extra.results.some((r) => r.company.name.includes('Chandika Textiles'))
  );
  assert.ok(extra.totalMatches <= 15);
});

test('Partial company name searches rank prefix/strong matches above broader ones', () => {
  const partial = searchCompanies(index, { query: 'Quillon Agro' });
  assert.ok(partial.totalMatches >= 2);
  assert.equal(partial.results[0].company.name, 'Quillon Agro Private Limited');
  assert.ok(
    partial.results.some((r) => r.company.name === 'Quillon Agro India Private Limited')
  );
});

test('Partial and lowercase CIN matching', () => {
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

test('Empty, whitespace-only, incorrect, and very long inputs', () => {
  const empty = searchCompanies(index, { query: '' });
  assert.equal(empty.isEmptySearch, true);

  const spaces = searchCompanies(index, { query: '   \t   ' });
  assert.equal(spaces.isEmptySearch, true);

  const incorrect = searchCompanies(index, { query: 'Bluepekxzz' });
  assert.equal(incorrect.totalMatches, 0);
  assert.ok(incorrect.suggestions.length > 0);

  const veryLong = 'Bluepeak '.repeat(60);
  const longRes = searchCompanies(index, { query: veryLong });
  assert.equal(longRes.wasTruncated, true);
  assert.ok(longRes.effectiveQuery.length <= MAX_QUERY_LENGTH);

  const specials = searchCompanies(index, { query: '(India) & [Ltd] .*+?^${}|\\' });
  assert.ok(Array.isArray(specials.results));
});

test('State and Status filters combine cleanly and detect filter conflicts', () => {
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
  assert.equal(combined.results[0].duplicateInStateCount, 3);

  const conflict = searchCompanies(index, {
    query: 'U91543WB1991PTC100411',
    state: 'Karnataka',
  });
  assert.equal(conflict.totalMatches, 0);
  assert.equal(conflict.unfilteredMatchCount, 1);
  assert.ok(conflict.filterHint && conflict.filterHint.includes('West Bengal'));
});

const failed = results.filter((r) => !r.passed);
console.log(`\nSummary: ${results.length - failed.length}/${results.length} tests passed.`);
if (failed.length > 0) {
  process.exit(1);
}
