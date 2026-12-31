import { SearchX, FilterX, ArrowRight, RotateCcw } from 'lucide-react';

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
      className="rounded-2xl border border-slate-200 bg-white px-5 py-9 sm:px-10 sm:py-11 shadow-2xs"
    >
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500">
          <SearchX className="h-5 w-5" aria-hidden="true" />
        </div>

        <h2 className="text-lg font-semibold text-navy-900">
          No matching companies found
        </h2>

        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          {query ? (
            <>
              We couldn&apos;t find any registered or previous company name matching{' '}
              <span className="font-semibold text-navy-900 break-words">
                &ldquo;{query}&rdquo;
              </span>
              {hasFilters ? ' within your selected filters.' : '.'}
            </>
          ) : (
            <>No records match the selected State and Company Status combination.</>
          )}
        </p>

        {/* Actionable banner when relaxing filters reveals matches */}
        {canRelaxFilters && (
          <div className="mt-5 rounded-xl border border-blue-200 bg-brand-50/80 p-4 text-left">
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
                className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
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
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Did you mean
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {suggestions.map((item) => (
                <button
                  key={`${item.kind}-${item.label}`}
                  type="button"
                  onClick={() => onSelectSuggestion(item.query)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-navy-900 shadow-2xs transition-colors hover:border-brand-500/60 hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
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

        <div className="mt-6 pt-6 border-t border-slate-100 text-left rounded-xl bg-slate-50/70 p-4 border border-slate-200/70">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
            What you can try next
          </p>
          <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
            <li>Search with fewer words (for example, just the core brand name).</li>
            <li>Check for spelling errors or search using a company&apos;s former name.</li>
            <li>Enter a full or partial CIN registration number (e.g. first 8 characters).</li>
          </ul>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset search &amp; filters</span>
          </button>
        </div>
      </div>
    </section>
  );
}
