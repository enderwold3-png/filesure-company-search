import { AlertTriangle, RotateCcw } from 'lucide-react';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import FilterBar from './components/FilterBar.jsx';
import EmptyState from './components/EmptyState.jsx';
import NoResultsState from './components/NoResultsState.jsx';
import ResultsList from './components/ResultsList.jsx';
import { useCompanySearch } from './hooks/useCompanySearch.js';

export default function App() {
  const {
    isLoading,
    error,
    retryLoad,
    totalRecords,
    states,
    statuses,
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
  } = useCompanySearch();

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF0FF] text-[#1E293B]">
      <Header totalRecords={totalRecords} onBrandClick={resetAll} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Hero Intro */}
        <section className="max-w-2xl">
          <span className="inline-flex items-center rounded-[8px] border border-[#A5B4FC] bg-[#C7D2FE]/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1E1B4B]">
            Corporate Registry Intelligence
          </span>
          <h1 className="mt-3 text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#1E1B4B] leading-tight">
            Indian Company Search Platform
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
            Look up registered Indian entities, trace former corporate names, and
            verify CIN filings with intelligent, typo-tolerant search.
          </p>
        </section>

        {/* Search & Filter Panel */}
        <section aria-label="Search and filters" className="fs-box p-4 sm:p-6 shadow-xs">
          <SearchBar
            value={query}
            onChange={setQuery}
            onClear={clearQuery}
            wasTruncated={searchResponse.wasTruncated}
            disabled={isLoading || Boolean(error)}
          />

          <FilterBar
            states={states}
            statuses={statuses}
            stateFilter={stateFilter}
            statusFilter={statusFilter}
            onStateChange={setStateFilter}
            onStatusChange={setStatusFilter}
            onClearFilters={clearFilters}
            onResetAll={resetAll}
            hasQuery={Boolean(query.trim())}
            totalMatches={searchResponse.totalMatches}
            isEmptySearch={searchResponse.isEmptySearch}
            disabled={isLoading || Boolean(error)}
          />
        </section>

        {/* Main Results / State Area */}
        {isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="fs-box p-5 sm:p-6 shadow-xs"
          >
            <div className="space-y-4">
              <div className="h-4 w-48 rounded-[8px] bg-[#E0E7FF]" />
              <div className="space-y-3 pt-1">
                {[1, 2, 3].map((row) => (
                  <div key={row} className="h-24 w-full rounded-[12px] bg-[#EEF0FF]" />
                ))}
              </div>
            </div>
            <span className="sr-only">Loading company dataset…</span>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="fs-box p-6 sm:p-8 text-center shadow-xs"
          >
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-[12px] bg-rose-50 text-rose-700 border border-rose-200">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-base font-semibold text-[#1E293B]">
              Unable to load company dataset
            </h2>
            <p className="mt-1.5 text-sm text-[#475569] max-w-md mx-auto">
              {error}
            </p>
            <button
              type="button"
              onClick={retryLoad}
              className="fs-btn-primary mt-5 inline-flex items-center gap-1.5 px-4 py-2 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/40"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Try again</span>
            </button>
          </div>
        ) : searchResponse.isEmptySearch ? (
          <EmptyState
            exampleQueries={exampleQueries}
            onSelectExample={setQuery}
            totalRecords={totalRecords}
          />
        ) : searchResponse.totalMatches === 0 ? (
          <NoResultsState
            query={searchResponse.effectiveQuery}
            stateFilter={stateFilter}
            statusFilter={statusFilter}
            unfilteredMatchCount={searchResponse.unfilteredMatchCount}
            filterHint={searchResponse.filterHint}
            suggestions={searchResponse.suggestions}
            onSelectSuggestion={setQuery}
            onClearFilters={clearFilters}
            onResetAll={resetAll}
          />
        ) : (
          <ResultsList
            results={searchResponse.results}
            query={searchResponse.effectiveQuery}
          />
        )}
      </main>

      <footer className="border-t-2 border-[#A5B4FC] bg-[#C7D2FE]/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#475569]">
          <span className="font-semibold text-[#1E1B4B]">FileSure – Company Search</span>
          <span>
            Verified index of {totalRecords || 600} Indian corporate records (fictional dataset).
          </span>
        </div>
      </footer>
    </div>
  );
}
