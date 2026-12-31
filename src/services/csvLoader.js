import Papa from 'papaparse';

const CSV_URL = '/data/companies.csv';

let cachedDataset = null;

/**
 * Splits a previous-name cell into clean individual names when delimited
 * by semicolons or pipes (single names stay as a 1-item array).
 */
function parseOldNames(rawOldName) {
  if (!rawOldName) return [];
  return rawOldName
    .split(/[;|]+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

/**
 * Normalizes company text for consistent matching:
 * - lowercases
 * - removes parentheses, dots, commas, and punctuation noise
 * - standardizes common Indian legal suffixes (Pvt -> Private, Ltd -> Limited, LLP -> LLP)
 * - collapses repeated whitespace
 */
export function normalizeCompanyText(value) {
  if (!value) return '';
  return String(value)
    .toLowerCase()
    .replace(/[().,&/\\-]+/g, ' ')
    .replace(/\bpvt\b/g, 'private')
    .replace(/\bltd\b/g, 'limited')
    .replace(/\bl\s+l\s+p\b/g, 'llp')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Strips common Indian legal suffixes (Pvt, Private, Ltd, Limited, LLP)
 * so matching focuses on the actual distinctive company name.
 */
export function stripLegalSuffixes(value) {
  const normalized = normalizeCompanyText(value);
  if (!normalized) return '';
  return normalized
    .replace(/\b(private|pvt|limited|ltd|llp)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extracts a 4-digit year from a YYYY-MM-DD incorporation date string.
 */
function extractYear(dateString) {
  if (!dateString) return '';
  const match = /^(\d{4})/.exec(dateString.trim());
  return match ? match[1] : '';
}

/**
 * Safely parses paid-up capital string into a finite number, or null.
 */
function parseCapital(rawCapital) {
  if (rawCapital === undefined || rawCapital === null || rawCapital === '') {
    return null;
  }
  const numeric = Number(String(rawCapital).replace(/[^0-9.-]/g, ''));
  return Number.isFinite(numeric) ? numeric : null;
}

/**
 * Maps a raw parsed CSV row into the app's clean company object.
 * Preserves original display strings while precomputing normalized & suffix-stripped fields.
 */
function normalizeRow(row, rowIndex) {
  const companyNumber = String(
    row.company_number ?? row.cin ?? row.registration_number ?? ''
  )
    .trim()
    .toUpperCase();

  const name = String(row.name ?? row.company_name ?? '').trim();
  const oldName = String(
    row.old_name ?? row.previous_name ?? row.previous_names ?? ''
  ).trim();
  const state = String(row.state ?? '').trim();
  const incorporated = String(row.incorporated ?? row.incorporation_date ?? '').trim();
  const status = String(row.status ?? '').trim();
  const paidUpCapitalInr = parseCapital(row.paid_up_capital_inr ?? row.paid_up_capital);

  if (!companyNumber && !name) {
    return null;
  }

  const oldNames = parseOldNames(oldName);
  const normalizedName = normalizeCompanyText(name);
  const coreName = stripLegalSuffixes(name);
  const normalizedOldNames = oldNames.map(normalizeCompanyText);
  const coreOldNames = oldNames.map(stripLegalSuffixes);

  return {
    id: companyNumber || `row-${rowIndex}`,
    companyNumber,
    name,
    oldName,
    oldNames,
    state,
    incorporated,
    incorporatedYear: extractYear(incorporated),
    status,
    paidUpCapitalInr,
    normalizedName,
    coreName,
    coreNameTokens: coreName ? coreName.split(' ').filter(Boolean) : [],
    normalizedOldName: normalizedOldNames.join(' '),
    normalizedOldNames,
    coreOldName: coreOldNames.join(' '),
    coreOldNames,
    coreOldNameTokensList: coreOldNames.map((item) =>
      item ? item.split(' ').filter(Boolean) : []
    ),
    normalizedCin: companyNumber.toLowerCase(),
  };
}

/**
 * Pure CSV parsing function so it can be tested directly in Node as well as in the browser.
 */
export function parseCompaniesCsv(csvText) {
  if (typeof csvText !== 'string' || !csvText.trim()) {
    throw new Error('The company dataset CSV appears to be empty.');
  }

  // Strip UTF-8 BOM if present at the start of the file
  const sanitizedCsv = csvText.replace(/^\uFEFF/, '');

  const parsed = Papa.parse(sanitizedCsv, {
    header: true,
    skipEmptyLines: 'greedy',
    transformHeader: (header) => header.trim().toLowerCase(),
  });

  if (parsed.errors.length > 0 && parsed.data.length === 0) {
    throw new Error(`Could not parse company CSV: ${parsed.errors[0].message}`);
  }

  const companies = parsed.data
    .map((row, idx) => normalizeRow(row, idx))
    .filter(Boolean);

  if (companies.length === 0) {
    throw new Error('No valid company records were found in the dataset.');
  }

  // Derive filter options strictly from the actual dataset
  const stateSet = new Set();
  const statusSet = new Set();

  for (const company of companies) {
    if (company.state) stateSet.add(company.state);
    if (company.status) statusSet.add(company.status);
  }

  const states = Array.from(stateSet).sort((a, b) => a.localeCompare(b));
  const statuses = Array.from(statusSet).sort((a, b) => a.localeCompare(b));

  return {
    companies,
    states,
    statuses,
    totalCount: companies.length,
    parseWarnings: parsed.errors.length,
  };
}

/**
 * Fetches and caches the companies CSV dataset once on startup.
 * Pass forceRefresh = true to retry after an error.
 */
export async function loadCompaniesDataset({ url = CSV_URL, forceRefresh = false } = {}) {
  if (cachedDataset && !forceRefresh) {
    return cachedDataset;
  }

  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Failed to load company dataset (HTTP ${response.status}).`);
  }

  const csvText = await response.text();
  const dataset = parseCompaniesCsv(csvText);
  cachedDataset = dataset;
  return dataset;
}
