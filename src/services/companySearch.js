import Fuse from 'fuse.js';
import { normalizeCompanyText } from './csvLoader.js';

export const MAX_QUERY_LENGTH = 160;

// Primary fuzzy search configuration tuned for Indian company names & minor typos
const PRIMARY_FUSE_OPTIONS = {
  includeScore: true,
  includeMatches: true,
  ignoreLocation: true,
  minMatchCharLength: 2,
  threshold: 0.34,
  keys: [
    { name: 'name', weight: 1.0 },
    { name: 'normalizedName', weight: 0.95 },
    { name: 'oldName', weight: 0.85 },
    { name: 'normalizedOldName', weight: 0.8 },
    { name: 'companyNumber', weight: 0.45 },
  ],
};

// Looser fuzzy search used ONLY to propose alternative searches when 0 results match
const SUGGESTION_FUSE_OPTIONS = {
  includeScore: true,
  includeMatches: true,
  ignoreLocation: true,
  minMatchCharLength: 2,
  threshold: 0.56,
  keys: [
    { name: 'normalizedName', weight: 1.0 },
    { name: 'normalizedOldName', weight: 0.9 },
    { name: 'companyNumber', weight: 0.5 },
  ],
};

const STATUS_SORT_PRIORITY = {
  Active: 0,
  Amalgamated: 1,
  'Under Liquidation': 2,
  'Strike Off': 3,
};

/**
 * Cleans user input safely, collapsing repeated spaces and capping very long inputs
 * so fuzzy matching stays fast and layouts stay tidy.
 */
export function cleanSearchQuery(rawQuery) {
  if (typeof rawQuery !== 'string') {
    return { effectiveQuery: '', normalizedQuery: '', wasTruncated: false };
  }

  const collapsed = rawQuery.replace(/\s+/g, ' ').trim();
  const wasTruncated = collapsed.length > MAX_QUERY_LENGTH;
  const effectiveQuery = wasTruncated
    ? collapsed.slice(0, MAX_QUERY_LENGTH).trim()
    : collapsed;

  return {
    effectiveQuery,
    normalizedQuery: normalizeCompanyText(effectiveQuery),
    wasTruncated,
  };
}

/**
 * Detects whether a query looks like a CIN / company registration number
 * (or a partial fragment of one) rather than a company name.
 */
export function looksLikeCinQuery(query) {
  if (!query) return false;
  const compact = query.replace(/\s+/g, '');
  if (compact.length < 3 || /\s/.test(query.trim())) return false;

  // Contains digits with no regular multi-word name pattern (e.g. U63241UP..., 100137, PTC102)
  if (/^[ul]?\d{2,}/i.test(compact)) return true;
  if (/^(ptc|plc)\d+/i.test(compact)) return true;
  if (/\d{3,}/.test(compact) && /^[a-z0-9]+$/i.test(compact)) return true;
  return false;
}

/**
 * Builds the reusable search index once from the normalized company records.
 */
export function createCompanySearchIndex(companies) {
  const safeCompanies = Array.isArray(companies) ? companies : [];
  const primaryFuse = new Fuse(safeCompanies, PRIMARY_FUSE_OPTIONS);
  const suggestionFuse = new Fuse(safeCompanies, SUGGESTION_FUSE_OPTIONS);

  // Precompute duplicate name counts so similar/identical company names are easy to spot
  const nameCounts = new Map();
  const nameStateCounts = new Map();

  for (const company of safeCompanies) {
    const nameKey = company.normalizedName;
    nameCounts.set(nameKey, (nameCounts.get(nameKey) || 0) + 1);

    const nameStateKey = `${nameKey}|${company.state.toLowerCase()}`;
    nameStateCounts.set(nameStateKey, (nameStateCounts.get(nameStateKey) || 0) + 1);
  }

  return {
    companies: safeCompanies,
    primaryFuse,
    suggestionFuse,
    nameCounts,
    nameStateCounts,
  };
}

/**
 * Checks whether a company matches the active State and Status filters.
 */
function matchesFilters(company, stateFilter, statusFilter) {
  if (stateFilter && company.state !== stateFilter) return false;
  if (statusFilter && company.status !== statusFilter) return false;
  return true;
}

/**
 * Determines why a company matched the query (current name, previous name, CIN, or combination)
 * so the UI can clearly explain matches—especially when triggered by an old name.
 */
function inferMatchReason(company, effectiveQuery, normalizedQuery, fuseMatches = []) {
  const compactQuery = effectiveQuery.replace(/\s+/g, '').toLowerCase();

  const cinDirect =
    compactQuery.length >= 2 && company.normalizedCin.includes(compactQuery);
  if (cinDirect && looksLikeCinQuery(effectiveQuery)) {
    return 'cin';
  }

  const nameContains =
    normalizedQuery.length >= 2 && company.normalizedName.includes(normalizedQuery);
  const oldNameContains =
    Boolean(company.normalizedOldName) &&
    normalizedQuery.length >= 2 &&
    company.normalizedOldName.includes(normalizedQuery);

  if (nameContains && oldNameContains) return 'both';
  if (oldNameContains && !nameContains) return 'old_name';
  if (nameContains) return 'name';

  // Fall back to token-level overlap for multi-word fuzzy queries
  const tokens = normalizedQuery.split(' ').filter((t) => t.length >= 2);
  if (tokens.length > 0 && company.normalizedOldName) {
    const nameHits = tokens.filter((t) => company.normalizedName.includes(t)).length;
    const oldHits = tokens.filter((t) => company.normalizedOldName.includes(t)).length;
    if (oldHits > nameHits) return 'old_name';
    if (oldHits > 0 && nameHits > 0) return 'both';
  }

  // Otherwise inspect Fuse match keys
  const matchedKeys = new Set(fuseMatches.map((m) => m.key));
  const hitName = matchedKeys.has('name') || matchedKeys.has('normalizedName');
  const hitOldName =
    matchedKeys.has('oldName') || matchedKeys.has('normalizedOldName');
  const hitCin = matchedKeys.has('companyNumber');

  if (hitOldName && !hitName) return 'old_name';
  if (hitName && hitOldName) return 'both';
  if (hitCin && !hitName && !hitOldName) return 'cin';
  return 'name';
}

/**
 * Computes direct exact/partial matches and Fuse.js fuzzy matches, ranked sensibly
 * so exact CINs and exact names always appear above approximate matches.
 */
function runRankedSearch(index, effectiveQuery, normalizedQuery) {
  const compactCinQuery = effectiveQuery.replace(/\s+/g, '').toLowerCase();
  const isCinMode = looksLikeCinQuery(effectiveQuery);
  const scoredById = new Map();

  const registerCandidate = (candidate) => {
    const existing = scoredById.get(candidate.company.id);
    if (!existing || candidate.score < existing.score) {
      scoredById.set(candidate.company.id, candidate);
    }
  };

  // 1. Direct CIN / registration number & exact/substring name checks
  for (const company of index.companies) {
    const cin = company.normalizedCin;

    if (compactCinQuery.length >= 2 && cin === compactCinQuery) {
      registerCandidate({
        company,
        score: -10,
        matchType: 'cin-exact',
        matchReason: 'cin',
        fuseMatches: [],
      });
      continue;
    }

    if (compactCinQuery.length >= 3 && cin.startsWith(compactCinQuery)) {
      registerCandidate({
        company,
        score: -8,
        matchType: 'cin-prefix',
        matchReason: 'cin',
        fuseMatches: [],
      });
      continue;
    }

    if (compactCinQuery.length >= 3 && isCinMode && cin.includes(compactCinQuery)) {
      registerCandidate({
        company,
        score: -6,
        matchType: 'cin-partial',
        matchReason: 'cin',
        fuseMatches: [],
      });
      continue;
    }

    if (normalizedQuery.length >= 2) {
      if (company.normalizedName === normalizedQuery) {
        registerCandidate({
          company,
          score: -5,
          matchType: 'name-exact',
          matchReason:
            company.normalizedOldName === normalizedQuery ? 'both' : 'name',
          fuseMatches: [],
        });
      } else if (
        company.normalizedOldName &&
        company.normalizedOldName === normalizedQuery
      ) {
        registerCandidate({
          company,
          score: -4.5,
          matchType: 'old-name-exact',
          matchReason: 'old_name',
          fuseMatches: [],
        });
      } else if (company.normalizedName.includes(normalizedQuery)) {
        const starts = company.normalizedName.startsWith(normalizedQuery);
        registerCandidate({
          company,
          score: starts ? -3 : -2,
          matchType: 'name-substring',
          matchReason:
            company.normalizedOldName &&
            company.normalizedOldName.includes(normalizedQuery)
              ? 'both'
              : 'name',
          fuseMatches: [],
        });
      } else if (
        company.normalizedOldName &&
        company.normalizedOldName.includes(normalizedQuery)
      ) {
        registerCandidate({
          company,
          score: -1.5,
          matchType: 'old-name-substring',
          matchReason: 'old_name',
          fuseMatches: [],
        });
      }
    }
  }

  // 2. Fuse.js fuzzy search for spelling mistakes & approximate matches.
  // Skip fuzzy name noise when user clearly entered a registration number that already matched directly.
  if (!isCinMode || scoredById.size === 0) {
    const queryForFuse = normalizedQuery || effectiveQuery;
    const fuseResults = index.primaryFuse.search(queryForFuse);

    for (const hit of fuseResults) {
      const company = hit.item;
      // Avoid matching random CIN fragments against normal text searches
      if (
        !isCinMode &&
        hit.matches?.every((m) => m.key === 'companyNumber') &&
        hit.score > 0.25
      ) {
        continue;
      }

      const matchReason = inferMatchReason(
        company,
        effectiveQuery,
        normalizedQuery,
        hit.matches
      );

      registerCandidate({
        company,
        score: hit.score ?? 0.5,
        matchType: 'fuzzy',
        matchReason,
        fuseMatches: hit.matches || [],
      });
    }
  }

  // 3. Deterministic ranking: match score -> Active status first -> alphabetical name -> CIN
  return Array.from(scoredById.values()).sort((a, b) => {
    const scoreDiff = a.score - b.score;
    if (Math.abs(scoreDiff) > 0.001) return scoreDiff;

    const statusA = STATUS_SORT_PRIORITY[a.company.status] ?? 99;
    const statusB = STATUS_SORT_PRIORITY[b.company.status] ?? 99;
    if (statusA !== statusB) return statusA - statusB;

    const nameDiff = a.company.name.localeCompare(b.company.name);
    if (nameDiff !== 0) return nameDiff;

    return a.company.companyNumber.localeCompare(b.company.companyNumber);
  });
}

/**
 * Generates up to 5 alternative search terms from the real CSV dataset when no results match.
 * Never invents names.
 */
function buildAlternativeSuggestions(index, effectiveQuery, normalizedQuery, limit = 5) {
  const target = normalizedQuery || effectiveQuery;
  if (!target || target.length < 2) return [];

  const suggestions = [];
  const seen = new Set();

  // First try looser Fuse.js match against full company & previous names
  const looseHits = index.suggestionFuse.search(target, { limit: 15 });

  for (const hit of looseHits) {
    const company = hit.item;
    const matchedOld = hit.matches?.some(
      (m) => m.key === 'normalizedOldName' || m.key === 'oldName'
    );
    const matchedName = hit.matches?.some(
      (m) => m.key === 'normalizedName' || m.key === 'name'
    );

    const candidateText =
      matchedOld && !matchedName && company.oldName ? company.oldName : company.name;
    const key = candidateText.toLowerCase();

    if (!seen.has(key) && candidateText) {
      seen.add(key);
      suggestions.push({
        label: candidateText,
        query: candidateText,
        kind: matchedOld && !matchedName ? 'previous' : 'company',
      });
    }

    if (suggestions.length >= limit) break;
  }

  // If still empty (e.g., multi-word query with one garbage word), try first meaningful word
  if (suggestions.length < limit) {
    const words = target.split(' ').filter((w) => w.length >= 3);
    for (const word of words) {
      const wordHits = index.suggestionFuse.search(word, { limit: 6 });
      for (const hit of wordHits) {
        const firstWord = hit.item.name.split(' ')[0];
        const key = firstWord.toLowerCase();
        if (!seen.has(key) && firstWord.length >= 3) {
          seen.add(key);
          suggestions.push({
            label: firstWord,
            query: firstWord,
            kind: 'brand',
          });
        }
        if (suggestions.length >= limit) break;
      }
      if (suggestions.length >= limit) break;
    }
  }

  return suggestions;
}

/**
 * Summarizes which states/statuses have matches when filters caused zero results.
 */
function buildFilterHint(unfilteredResults, stateFilter, statusFilter) {
  if (!unfilteredResults.length) return null;

  const states = new Set();
  const statuses = new Set();

  for (const item of unfilteredResults) {
    states.add(item.company.state);
    statuses.add(item.company.status);
  }

  const parts = [];
  if (stateFilter && !states.has(stateFilter)) {
    const stateList = Array.from(states).slice(0, 3).join(', ');
    parts.push(
      `found in ${stateList}${states.size > 3 ? ` (+${states.size - 3} more)` : ''}`
    );
  }
  if (statusFilter && !statuses.has(statusFilter)) {
    parts.push(`statuses: ${Array.from(statuses).join(', ')}`);
  }

  return parts.length > 0 ? parts.join(' • ') : null;
}

/**
 * Main entry point combining search query, State filter, and Status filter.
 */
export function searchCompanies(index, { query = '', state = '', status = '' } = {}) {
  const { effectiveQuery, normalizedQuery, wasTruncated } = cleanSearchQuery(query);
  const stateFilter = state.trim();
  const statusFilter = status.trim();
  const activeFiltersCount = (stateFilter ? 1 : 0) + (statusFilter ? 1 : 0);

  if (!index || !Array.isArray(index.companies)) {
    return {
      results: [],
      totalMatches: 0,
      isEmptySearch: true,
      wasTruncated,
      effectiveQuery,
      activeFiltersCount,
      unfilteredMatchCount: 0,
      filterHint: null,
      suggestions: [],
    };
  }

  // Helpful empty state before the user types a query or selects a filter
  if (!effectiveQuery && activeFiltersCount === 0) {
    return {
      results: [],
      totalMatches: 0,
      isEmptySearch: true,
      wasTruncated,
      effectiveQuery,
      activeFiltersCount: 0,
      unfilteredMatchCount: 0,
      filterHint: null,
      suggestions: [],
    };
  }

  let unfilteredResults;

  if (!effectiveQuery) {
    // Filter-only browsing mode
    unfilteredResults = index.companies
      .map((company) => ({
        company,
        score: 0,
        matchType: 'filter',
        matchReason: 'filter',
        fuseMatches: [],
      }))
      .sort((a, b) => {
        const statusA = STATUS_SORT_PRIORITY[a.company.status] ?? 99;
        const statusB = STATUS_SORT_PRIORITY[b.company.status] ?? 99;
        if (statusA !== statusB) return statusA - statusB;
        const nameDiff = a.company.name.localeCompare(b.company.name);
        if (nameDiff !== 0) return nameDiff;
        return a.company.companyNumber.localeCompare(b.company.companyNumber);
      });
  } else {
    unfilteredResults = runRankedSearch(index, effectiveQuery, normalizedQuery);
  }

  const filteredResults = unfilteredResults
    .filter((entry) => matchesFilters(entry.company, stateFilter, statusFilter))
    .map((entry) => {
      const nameCount = index.nameCounts.get(entry.company.normalizedName) || 1;
      const nameStateKey = `${entry.company.normalizedName}|${entry.company.state.toLowerCase()}`;
      const nameStateCount = index.nameStateCounts.get(nameStateKey) || 1;
      return {
        ...entry,
        duplicateNameCount: nameCount,
        duplicateInStateCount: nameStateCount,
      };
    });

  let suggestions = [];
  let filterHint = null;

  if (filteredResults.length === 0 && effectiveQuery) {
    if (activeFiltersCount > 0 && unfilteredResults.length > 0) {
      filterHint = buildFilterHint(unfilteredResults, stateFilter, statusFilter);
    } else {
      suggestions = buildAlternativeSuggestions(index, effectiveQuery, normalizedQuery);
    }
  }

  return {
    results: filteredResults,
    totalMatches: filteredResults.length,
    isEmptySearch: false,
    wasTruncated,
    effectiveQuery,
    activeFiltersCount,
    unfilteredMatchCount: unfilteredResults.length,
    filterHint,
    suggestions,
  };
}
