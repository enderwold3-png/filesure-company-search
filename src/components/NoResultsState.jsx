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
      className="fs-box p-6 sm:p-8 shadow-xs"
    >
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-[12px] border border-[#A5B4FC] bg-[#EEF0FF] text-[#4F46E5]">
          <SearchX className="h-5 w-5" aria-hidden="true" />
        </div>

        <h2 className="text-lg font-semibold text-[#1E1B4B]">
          No matching companies found
        </h2>

        <p className="mt-2 text-sm text-[#475569] leading-relaxed">
          {query ? (
            <>
              We couldn&apos;t find any registered or previous company name matching{' '}
              <span className="font-semibold text-[#1E293B] break-words">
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
          <div className="mt-5 fs-box bg-[#EEF0FF] p-4 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="text-sm text-[#1E1B4B]">
                <span className="font-semibold">
                  {unfilteredMatchCount}{' '}
                  {unfilteredMatchCount === 1 ? 'match exists' : 'matches exist'}
                </span>{' '}
                without your current filters
                {filterHint && (
                  <p className="mt-0.5 text-xs text-[#475569]">{filterHint}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClearFilters}
                className="fs-btn-primary shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/40"
              >
                <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear filters</span>
              </button>
            </div>
          </div>
        )}

        {/* Alternative suggestions from the real dataset */}
        {suggestions.length > 0 && (
          <div className="mt-6 pt-6 border-t border-[#A5B4FC]/60">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-3">
              Did you mean
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {suggestions.map((item) => (
                <button
                  key={`${item.kind}-${item.label}`}
                  type="button"
                  onClick={() => onSelectSuggestion(item.query)}
                  className="fs-btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/40"
                >
                  <span className="text-[#1E1B4B]">{item.label}</span>
                  {item.kind === 'previous' && (
                    <span className="rounded-[6px] bg-[#EEF0FF] px-1.5 py-0.5 text-[10px] font-medium text-[#4F46E5]">
                      old name
                    </span>
                  )}
                  <ArrowRight className="h-3 w-3 text-[#4F46E5]" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 rounded-[12px] border border-[#A5B4FC]/80 bg-[#EEF0FF]/70 p-4 text-left">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E1B4B] mb-2">
            What you can try next
          </p>
          <ul className="space-y-1.5 text-xs text-[#475569] list-disc pl-4">
            <li>Search with fewer words (for example, just the core brand name).</li>
            <li>Check for spelling errors or search using a company&apos;s former name.</li>
            <li>Enter a full or partial CIN registration number (e.g. first 8 characters).</li>
          </ul>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={onResetAll}
            className="fs-btn-primary inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/40"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset search &amp; filters</span>
          </button>
        </div>
      </div>
    </section>
  );
}
