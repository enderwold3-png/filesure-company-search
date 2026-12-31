import { SearchX, FilterX, ArrowRight } from 'lucide-react';

export default function NoResultsState({
  query,
  stateFilter,
  statusFilter,
  unfilteredMatchCount,
  filterHint,
  suggestions,
  onSelectSuggestion,
  onClearFilters,
  onResetAll,
}) {
  const hasFilters = Boolean(stateFilter || statusFilter);
  const canRelaxFilters = hasFilters && query && unfilteredMatchCount > 0;

  return (
    <section
      aria-label="No matching companies"
      className="rounded-2xl border border-slate-200 bg-white px-6 py-10 sm:px-10 sm:py-12 shadow-xs"
    >
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
          <SearchX className="h-6 w-6" aria-hidden="true" />
        </div>

        <h2 className="text-lg font-semibold text-navy-900">
          No matching companies found
        </h2>

        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          {query ? (
            <>
              We couldn&apos;t find any company matching{' '}
              <span className="font-semibold text-navy-900 break-words">
                &ldquo;{query}&rdquo;
              </span>
              {hasFilters ? ' with the selected filters.' : '.'}
            </>
          ) : (
            <>No companies match the selected State and Status filters.</>
          )}
        </p>

        {/* Actionable banner when relaxing filters reveals matches */}
        {canRelaxFilters && (
          <div className="mt-5 rounded-xl border border-brand-100 bg-brand-50/80 p-4 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="text-sm text-navy-900">
                <span className="font-semibold">
                  {unfilteredMatchCount}{' '}
                  {unfilteredMatchCount === 1 ? 'match exists' : 'matches exist'}
                </span>{' '}
                without your current filters
                {filterHint && (
                  <p className="mt-0.5 text-xs text-slate-600">{filterHint}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClearFilters}
                className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              >
                <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear filters</span>
              </button>
            </div>
          </div>
        )}

        {/* Alternative suggestions from the real dataset */}
        {suggestions.length > 0 && (
          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Did you mean
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {suggestions.map((item) => (
                <button
                  key={`${item.kind}-${item.label}`}
                  type="button"
                  onClick={() => onSelectSuggestion(item.query)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-navy-900 transition hover:border-brand-500 hover:bg-brand-50 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                >
                  <span>{item.label}</span>
                  {item.kind === 'previous' && (
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-brand-600">
                      old name
                    </span>
                  )}
                  <ArrowRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-slate-100 text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Search tips
          </p>
          <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-5">
            <li>Try searching with fewer words (e.g., the core company name only).</li>
            <li>Double-check spelling or search using a former/previous company name.</li>
            <li>Paste the CIN / registration number (partial digits also work).</li>
          </ul>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 hover:text-navy-900 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          >
            Reset search &amp; filters
          </button>
        </div>
      </div>
    </section>
  );
}
