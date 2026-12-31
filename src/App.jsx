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
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header totalRecords={totalRecords} onBrandClick={resetAll} />

      {/* Clean Institutional Hero + Search Command Center */}
      <section className="border-b border-slate-200/80 bg-slate-50/60 pt-8 pb-9 sm:pt-11 sm:pb-11">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/90 bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-600">
              Corporate Registry Intelligence
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-navy-900 leading-tight">
              Indian Company Search Platform
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Look up registered Indian entities, trace former corporate names, and
              verify CIN filings with intelligent, typo-tolerant search.
            </p>
          </div>

          {/* Elevated Search & Filter Panel */}
          <div className="mt-6 sm:mt-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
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
        </div>
      </section>

      {/* Main Content Area */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        {isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs"
          >
            <div className="space-y-4">
              <div className="h-4 w-48 rounded bg-slate-200" />
              <div className="space-y-3 pt-2">
                {[1, 2, 3].map((row) => (
                  <div key={row} className="h-24 w-full rounded-xl bg-slate-100" />
                ))}
              </div>
            </div>
            <span className="sr-only">Loading company dataset…</span>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50/70 p-6 sm:p-8 text-center"
          >
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-base font-semibold text-rose-900">
              Unable to load company dataset
            </h2>
            <p className="mt-1.5 text-sm text-rose-800/90 max-w-md mx-auto">
              {error}
            </p>
            <button
              type="button"
              onClick={retryLoad}
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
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

      <footer className="border-t border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-medium text-navy-900">FileSure – Company Search</span>
          <span>
            Verified index of {totalRecords || 600} Indian corporate records (fictional dataset).
          </span>
        </div>
      </footer>
    </div>
  );
}
