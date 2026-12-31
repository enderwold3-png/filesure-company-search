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

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Centered Hero + Search Row (matches reference style) */}
        <section aria-label="Company search" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1E293B]">
              Find any Indian company
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#475569]">
              Search by registered name, previous name, or CIN — even if the spelling is not exact
            </p>
          </div>

          <div className="w-full">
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
          </div>
        </section>

        {/* Results / State Area */}
        {isLoading ? (
          <div role="status" aria-live="polite" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2].map((card) => (
              <div key={card} className="fs-box p-6 space-y-3">
                <div className="h-5 w-2/3 rounded-[8px] bg-[#E0E7FF]" />
                <div className="h-4 w-1/2 rounded-[8px] bg-[#EEF0FF]" />
                <div className="h-4 w-1/3 rounded-[8px] bg-[#EEF0FF]" />
              </div>
            ))}
            <span className="sr-only">Loading company dataset…</span>
          </div>
        ) : error ? (
          <div role="alert" className="fs-box p-6 sm:p-8 text-center">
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

      <footer className="border-t border-[#A5B4FC] bg-[#C7D2FE]/45">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#475569]">
          <span className="font-semibold text-[#1E1B4B]">FileSure – Company Search</span>
          <span>
            {totalRecords || 600} fictional Indian corporate records
          </span>
        </div>
      </footer>
    </div>
  );
}
