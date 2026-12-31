import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { loadCompaniesDataset } from '../services/csvLoader.js';
import {
  createCompanySearchIndex,
  searchCompanies,
} from '../services/companySearch.js';

/**
 * Custom hook bridging the pure CSV loader & search engine to React state.
 */
export function useCompanySearch() {
  const [dataset, setDataset] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const deferredQuery = useDeferredValue(query);

  const fetchData = useCallback(async (forceRefresh = false) => {
    setIsLoading(true);
    setError(null);
    try {
      const loaded = await loadCompaniesDataset({ forceRefresh });
      setDataset(loaded);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while loading company data.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(false);
  }, [fetchData]);

  const searchIndex = useMemo(() => {
    if (!dataset) return null;
    return createCompanySearchIndex(dataset.companies);
  }, [dataset]);

  const searchResponse = useMemo(() => {
    return searchCompanies(searchIndex, {
      query: deferredQuery,
      state: stateFilter,
      status: statusFilter,
    });
  }, [searchIndex, deferredQuery, stateFilter, statusFilter]);

  // Derive real clickable example queries directly from the loaded CSV (never invented)
  const exampleQueries = useMemo(() => {
    if (!dataset || dataset.companies.length === 0) return [];

    const firstWithOldName = dataset.companies.find((c) => Boolean(c.oldName));
    const firstActive = dataset.companies.find((c) => c.status === 'Active');
    const firstSample = dataset.companies[0];

    // Pick a brand word that has multiple similar companies (great for demonstrating disambiguation)
    const examples = [];
    if (firstActive) {
      const brandWord = firstActive.name.split(' ')[0];
      examples.push({ label: brandWord, query: brandWord, hint: 'Similar names' });
    }
    if (firstWithOldName) {
      const oldShort = firstWithOldName.oldName.split(' ').slice(0, 2).join(' ');
      examples.push({ label: oldShort, query: oldShort, hint: 'Previous name' });
    }
    if (firstSample) {
      examples.push({
        label: firstSample.companyNumber,
        query: firstSample.companyNumber,
        hint: 'CIN lookup',
      });
    }
    if (firstActive) {
      const word = firstActive.name.split(' ')[0];
      if (word.length >= 5) {
        // Swap two adjacent middle characters to demonstrate real fuzzy typo tolerance
        const typo =
          word.slice(0, 2) + word[3] + word[2] + word.slice(4);
        examples.push({ label: typo, query: typo, hint: 'Typo tolerance' });
      }
    }

    return examples;
  }, [dataset]);

  const clearQuery = useCallback(() => setQuery(''), []);
  const clearFilters = useCallback(() => {
    setStateFilter('');
    setStatusFilter('');
  }, []);
  const resetAll = useCallback(() => {
    setQuery('');
    setStateFilter('');
    setStatusFilter('');
  }, []);
  const retryLoad = useCallback(() => fetchData(true), [fetchData]);

  return {
    isLoading,
    error,
    retryLoad,
    totalRecords: dataset?.totalCount ?? 0,
    states: dataset?.states ?? [],
    statuses: dataset?.statuses ?? [],
    query,
    setQuery,
    stateFilter,
    setStateFilter,
    statusFilter,
    setStatusFilter,
    searchResponse,
    exampleQueries,
    clearQuery,
    clearFilters,
    resetAll,
  };
}
