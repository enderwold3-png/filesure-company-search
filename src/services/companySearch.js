import Fuse from 'fuse.js';
import { normalizeCompanyText, stripLegalSuffixes } from './csvLoader.js';

export const MAX_QUERY_LENGTH = 160;

// Primary Fuse.js index operates strictly on suffix-stripped core names
// so legal suffixes like "Private Limited" or "Pvt Ltd" never pollute fuzzy matches.
const PRIMARY_FUSE_OPTIONS = {
  includeScore: true,
  includeMatches: true,
  ignoreLocation: true,
  minMatchCharLength: 2,
  threshold: 0.34,
  keys: [
    { name: 'coreName', weight: 1.0 },
    { name: 'coreOldNames', weight: 0.9 },
  ],
};

// Looser Fuse.js index used ONLY to propose alternative searches when 0 results match
const SUGGESTION_FUSE_OPTIONS = {
  includeScore: true,
  includeMatches: true,
  ignoreLocation: true,
  minMatchCharLength: 2,
  threshold: 0.54,
  keys: [
    { name: 'coreName', weight: 1.0 },
    { name: 'coreOldNames', weight: 0.9 },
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
 * Optimal string alignment (restricted Damerau-Levenshtein) distance.
 * Treats adjacent letter swaps (e.g. "bulepeak" vs "bluepeak") as distance 1,
 * as well as single missing, extra, or substituted characters.
 */
function damerauLevenshtein(a, b) {
  const lenA = a.length;
  const lenB = b.length;
  if (lenA === 0) return lenB;
  if (lenB === 0) return lenA;
  if (a === b) return 0;

  const dp = Array.from({ length: lenA + 1 }, () => new Array(lenB + 1).fill(0));
  for (let i = 0; i <= lenA; i += 1) dp[i][0] = i;
  for (let j = 0; j <= lenB; j += 1) dp[0][j] = j;

  for (let i = 1; i <= lenA; i += 1) {
    for (let j = 1; j <= lenB; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
    }
  }

  return dp[lenA][lenB];
}

/**
 * Cleans user input safely, collapsing repeated spaces and capping very long inputs
 * so fuzzy matching stays fast and layouts stay tidy.
 */
export function cleanSearchQuery(rawQuery) {
  if (typeof rawQuery !== 'string') {
    return {
      effectiveQuery: '',
      normalizedQuery: '',
      coreQuery: '',
      coreTokens: [],
      wasTruncated: false,
    };
  }

  const collapsed = rawQuery.replace(/\s+/g, ' ').trim();
  const wasTruncated = collapsed.length > MAX_QUERY_LENGTH;
  const effectiveQuery = wasTruncated
    ? collapsed.slice(0, MAX_QUERY_LENGTH).trim()
    : collapsed;

  const normalizedQuery = normalizeCompanyText(effectiveQuery);
  const coreQuery = stripLegalSuffixes(effectiveQuery);
  const rawTokens = coreQuery ? coreQuery.split(' ').filter(Boolean) : [];
  const multiCharTokens = rawTokens.filter((t) => t.length >= 2);
  const coreTokens = multiCharTokens.length > 0 ? multiCharTokens : rawTokens;

  return {
    effectiveQuery,
    normalizedQuery,
    coreQuery,
    coreTokens,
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

function matchesFilters(company, stateFilter, statusFilter) {
  if (stateFilter && company.state !== stateFilter) return false;
  if (statusFilter && company.status !== statusFilter) return false;
  return true;
}

/**
 * Scores how well a single query token matches a single target token.
 * Returns { kind, quality } or null when there is no genuine match.
 */
function matchToken(queryToken, targetToken) {
  if (queryToken === targetToken) {
    return { kind: 'exact', quality: 1.0 };
  }

  if (queryToken.length >= 2 && targetToken.startsWith(queryToken)) {
    const lenRatio = queryToken.length / targetToken.length;
    return { kind: 'prefix', quality: 0.86 + 0.1 * lenRatio };
  }

  if (queryToken.length >= 4 && targetToken.includes(queryToken)) {
    return { kind: 'substring', quality: 0.82 };
  }

  // Fuzzy edit-distance check for typos, missing/extra letters, and swaps
  if (queryToken.length < 3 || targetToken.length < 3) {
    return null;
  }

  const maxLen = Math.max(queryToken.length, targetToken.length);
  if (Math.abs(queryToken.length - targetToken.length) > 2) {
    return null;
  }

  let maxDist = 1;
  if (queryToken.length >= 7 && targetToken.length >= 7) {
    maxDist = 2;
  } else if (
    queryToken.length >= 6 &&
    targetToken.length >= 6 &&
    queryToken[0] === targetToken[0]
  ) {
    maxDist = 2;
  }

  const dist = damerauLevenshtein(queryToken, targetToken);
  if (dist > maxDist) return null;

  // For 3-char tokens, require same starting letter so unrelated 3-letter words don't cross-match
  if (queryToken.length === 3 && queryToken[0] !== targetToken[0]) {
    return null;
  }

  const quality = Math.max(0.55, 1 - dist / maxLen);
  return { kind: 'fuzzy', quality };
}

/**
 * Finds the best greedy 1-to-1 token alignment between query tokens and target tokens.
 * Prevents one target word from satisfying two different query words.
 */
function alignQueryTokens(queryTokens, targetTokens) {
  if (queryTokens.length === 0 || targetTokens.length === 0) {
    return { matchedCount: 0, exactCount: 0, prefixCount: 0, fuzzyCount: 0, avgQuality: 0 };
  }

  const usedTargets = new Set();
  let matchedCount = 0;
  let exactCount = 0;
  let prefixCount = 0;
  let fuzzyCount = 0;
  let qualitySum = 0;

  for (const qt of queryTokens) {
    let bestIdx = -1;
    let bestMatch = null;

    for (let j = 0; j < targetTokens.length; j += 1) {
      if (usedTargets.has(j)) continue;
      const m = matchToken(qt, targetTokens[j]);
      if (m && (!bestMatch || m.quality > bestMatch.quality)) {
        bestMatch = m;
        bestIdx = j;
      }
    }

    if (bestMatch && bestIdx !== -1) {
      usedTargets.add(bestIdx);
      matchedCount += 1;
      qualitySum += bestMatch.quality;
      if (bestMatch.kind === 'exact') exactCount += 1;
      else if (bestMatch.kind === 'prefix' || bestMatch.kind === 'substring') prefixCount += 1;
      else fuzzyCount += 1;
    }
  }

  return {
    matchedCount,
    exactCount,
    prefixCount,
    fuzzyCount,
    avgQuality: matchedCount > 0 ? qualitySum / queryTokens.length : 0,
  };
}

/**
 * Evaluates a single company name field (either registered name or one previous name)
 * against the cleaned query, returning a ranked score or null if not genuinely relevant.
 *
 * Lower score = higher relevance:
 *   10..12 : Exact registered name match
 *   20..22 : Exact previous name match
 *   30..39 : Very strong name match (exact phrase / all tokens exact)
 *   40..49 : Strong partial match (all tokens exact/prefix/substring)
 *   50..59 : Fuzzy spelling match (validated token alignment + Fuse.js)
 */
function evaluateFieldMatch({
  rawQueryLower,
  normalizedQuery,
  coreQuery,
  coreTokens,
  rawFieldLower,
  normalizedField,
  coreField,
  fieldTokens,
  isOldField,
  fuseScore,
}) {
  if (!coreField || coreTokens.length === 0) return null;

  const oldPenalty = isOldField ? 5 : 0;

  // Tier 1 & Tier 2: Exact full-name matches (character-exact -> normalized-exact -> suffix-stripped-exact)
  if (rawFieldLower && rawFieldLower === rawQueryLower) {
    return {
      score: isOldField ? 19.5 : 9.5,
      matchType: isOldField ? 'old-name-exact' : 'name-exact',
    };
  }

  if (normalizedField === normalizedQuery) {
    return {
      score: isOldField ? 20 : 10,
      matchType: isOldField ? 'old-name-exact' : 'name-exact',
    };
  }

  if (coreField === coreQuery) {
    return {
      score: isOldField ? 21 : 11,
      matchType: isOldField ? 'old-name-exact' : 'name-exact',
    };
  }

  // Token alignment check
  const alignment = alignQueryTokens(coreTokens, fieldTokens);
  const totalTokens = coreTokens.length;

  // Tier 3: Very strong match (contiguous phrase or all tokens exact)
  if (coreQuery.length >= 2 && coreField.startsWith(coreQuery)) {
    return {
      score: 30 + oldPenalty,
      matchType: isOldField ? 'old-name-strong' : 'name-strong',
    };
  }

  if (coreQuery.length >= 3 && coreField.includes(coreQuery)) {
    return {
      score: 32 + oldPenalty,
      matchType: isOldField ? 'old-name-strong' : 'name-strong',
    };
  }

  if (alignment.matchedCount === totalTokens && alignment.exactCount === totalTokens) {
    return {
      score: 33 + oldPenalty,
      matchType: isOldField ? 'old-name-strong' : 'name-strong',
    };
  }

  // Tier 4: Strong partial match (all query tokens match via exact/prefix/substring)
  if (alignment.matchedCount === totalTokens && alignment.fuzzyCount === 0) {
    return {
      score: 40 + oldPenalty + (1 - alignment.avgQuality) * 3,
      matchType: isOldField ? 'old-name-partial' : 'name-partial',
    };
  }

  // Tier 5: Fuzzy spelling match
  if (totalTokens === 1) {
    const qToken = coreTokens[0];
    // For single-word queries, allow validated token fuzzy match OR tight Fuse.js match
    if (alignment.matchedCount === 1) {
      return {
        score: 50 + oldPenalty + (1 - alignment.avgQuality) * 4,
        matchType: isOldField ? 'old-name-fuzzy' : 'name-fuzzy',
      };
    }
    if (
      qToken.length >= 4 &&
      typeof fuseScore === 'number' &&
      fuseScore <= 0.28 &&
      Math.abs(coreField.length - qToken.length) <= 3
    ) {
      return {
        score: 54 + oldPenalty + fuseScore * 4,
        matchType: isOldField ? 'old-name-fuzzy' : 'name-fuzzy',
      };
    }
    return null;
  }

  // Multi-word fuzzy queries (N >= 2):
  // Require ALL tokens to align for 2-word queries (eliminates unrelated common-word matches
  // like "Kaveriya Foods" matching "Everline Food"), and at least ~75% for 3+ word queries.
  const requiredTokens =
    totalTokens === 2 ? 2 : Math.ceil(totalTokens * 0.75);

  if (alignment.matchedCount >= requiredTokens && alignment.avgQuality >= 0.65) {
    const missingPenalty = (totalTokens - alignment.matchedCount) * 2;
    return {
      score: 50 + oldPenalty + missingPenalty + (1 - alignment.avgQuality) * 4,
      matchType: isOldField ? 'old-name-fuzzy' : 'name-fuzzy',
    };
  }

  return null;
}

/**
 * Computes direct CIN matches, exact/partial/fuzzy name matches across registered
 * and all previous names, and ranks them by strict relevance tiers.
 */
function runRankedSearch(index, cleaned) {
  const { effectiveQuery, normalizedQuery, coreQuery, coreTokens } = cleaned;
  const compactCinQuery = effectiveQuery.replace(/\s+/g, '').toLowerCase();
  const isCinMode = looksLikeCinQuery(effectiveQuery);

  // Collect Fuse.js fuzzy scores per company so Fuse participates in single-word & multi-word fuzzy discovery
  const fuseScoreById = new Map();
  if (!isCinMode && coreQuery.length >= 2) {
    const fuseHits = index.primaryFuse.search(coreQuery);
    for (const hit of fuseHits) {
      fuseScoreById.set(hit.item.id, hit.score ?? 0.5);
    }
  }

  const results = [];

  for (const company of index.companies) {
    const cin = company.normalizedCin;

    // 1. CIN / Registration Number matching (Tier 0)
    if (compactCinQuery.length >= 2 && cin === compactCinQuery) {
      results.push({
        company,
        score: 0,
        matchType: 'cin-exact',
        matchReason: 'cin',
      });
      continue;
    }

    if (compactCinQuery.length >= 3 && cin.startsWith(compactCinQuery)) {
      results.push({
        company,
        score: 1,
        matchType: 'cin-prefix',
        matchReason: 'cin',
      });
      continue;
    }

    if (compactCinQuery.length >= 3 && isCinMode && cin.includes(compactCinQuery)) {
      results.push({
        company,
        score: 2,
        matchType: 'cin-partial',
        matchReason: 'cin',
      });
      continue;
    }

    // If user typed a clear CIN that didn't match, don't run name fuzzy matching against it
    if (isCinMode) continue;

    // Edge case: user typed ONLY legal suffixes (e.g. "Private Limited" or "LLP")
    if (coreTokens.length === 0 && normalizedQuery.length >= 2) {
      const nameHit = company.normalizedName.includes(normalizedQuery);
      const oldHit = company.normalizedOldNames.some((o) => o.includes(normalizedQuery));
      if (nameHit || oldHit) {
        results.push({
          company,
          score: nameHit ? 48 : 49,
          matchType: nameHit ? 'name-partial' : 'old-name-partial',
          matchReason: nameHit && oldHit ? 'both' : oldHit ? 'old_name' : 'name',
        });
      }
      continue;
    }

    if (effectiveQuery.length < 2) continue;

    const fuseScore = fuseScoreById.get(company.id);
    const rawQueryLower = effectiveQuery.toLowerCase();

    // 2. Evaluate registered company name
    const nameEval = evaluateFieldMatch({
      rawQueryLower,
      normalizedQuery,
      coreQuery,
      coreTokens,
      rawFieldLower: company.name.toLowerCase(),
      normalizedField: company.normalizedName,
      coreField: company.coreName,
      fieldTokens: company.coreNameTokens,
      isOldField: false,
      fuseScore,
    });

    // 3. Evaluate EVERY previous/old company name
    let bestOldEval = null;
    for (let i = 0; i < company.coreOldNames.length; i += 1) {
      const oldEval = evaluateFieldMatch({
        rawQueryLower,
        normalizedQuery,
        coreQuery,
        coreTokens,
        rawFieldLower: company.oldNames[i].toLowerCase(),
        normalizedField: company.normalizedOldNames[i],
        coreField: company.coreOldNames[i],
        fieldTokens: company.coreOldNameTokensList[i],
        isOldField: true,
        fuseScore,
      });
      if (oldEval && (!bestOldEval || oldEval.score < bestOldEval.score)) {
        bestOldEval = oldEval;
      }
    }

    if (!nameEval && !bestOldEval) continue;

    let bestEval;
    let matchReason;

    if (nameEval && bestOldEval) {
      bestEval = nameEval.score <= bestOldEval.score ? nameEval : bestOldEval;
      matchReason = 'both';
    } else if (nameEval) {
      bestEval = nameEval;
      matchReason = 'name';
    } else {
      bestEval = bestOldEval;
      matchReason = 'old_name';
    }

    results.push({
      company,
      score: bestEval.score,
      matchType: bestEval.matchType,
      matchReason,
    });
  }

  // Deterministic ranking: relevance score -> Active status first -> alphabetical name -> CIN
  return results.sort((a, b) => {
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
function buildAlternativeSuggestions(index, cleaned, limit = 5) {
  const target = cleaned.coreQuery || cleaned.effectiveQuery;
  if (!target || target.length < 2) return [];

  const suggestions = [];
  const seen = new Set();

  const looseHits = index.suggestionFuse.search(target, { limit: 15 });

  for (const hit of looseHits) {
    const company = hit.item;
    const matchedOld = hit.matches?.some((m) => m.key === 'coreOldNames');
    const matchedName = hit.matches?.some((m) => m.key === 'coreName');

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
  const cleaned = cleanSearchQuery(query);
  const { effectiveQuery, wasTruncated } = cleaned;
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
    unfilteredResults = index.companies
      .map((company) => ({
        company,
        score: 0,
        matchType: 'filter',
        matchReason: 'filter',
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
    unfilteredResults = runRankedSearch(index, cleaned);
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
      suggestions = buildAlternativeSuggestions(index, cleaned);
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
