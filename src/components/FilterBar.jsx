import { ChevronDown, Filter, RotateCcw, X } from 'lucide-react';

export default function FilterBar({
  states,
  statuses,
  stateFilter,
  statusFilter,
  onStateChange,
  onStatusChange,
  onClearFilters,
  onResetAll,
  hasQuery,
  totalMatches,
  isEmptySearch,
  disabled,
}) {
  const hasFilters = Boolean(stateFilter || statusFilter);

  return (
    <div className="mt-4 pt-4 border-t border-slate-200/80 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 shrink-0">
          <Filter className="h-3.5 w-3.5 text-navy-700" aria-hidden="true" />
          <span>Filters</span>
        </div>

        <div className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center gap-2.5">
          {/* State Filter */}
          <div className="relative">
            <label htmlFor="state-filter" className="sr-only">
              Filter by state
            </label>
            <select
              id="state-filter"
              value={stateFilter}
              onChange={(e) => onStateChange(e.target.value)}
              disabled={disabled}
              className={`select-clean w-full sm:w-48 rounded-lg border py-2 pl-3 pr-9 text-sm font-medium transition-colors focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                stateFilter
                  ? 'border-brand-500/70 bg-brand-50/70 text-navy-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              <option value="">All States</option>
              {states.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
          </div>

          {/* Company Status Filter */}
          <div className="relative">
            <label htmlFor="status-filter" className="sr-only">
              Filter by company status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              disabled={disabled}
              className={`select-clean w-full sm:w-48 rounded-lg border py-2 pl-3 pr-9 text-sm font-medium transition-colors focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                statusFilter
                  ? 'border-brand-500/70 bg-brand-50/70 text-navy-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              <option value="">All Statuses</option>
              {statuses.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
          </div>

          {(hasFilters || hasQuery) && (
            <button
              type="button"
              onClick={hasFilters && !hasQuery ? onClearFilters : onResetAll}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {hasQuery && hasFilters
                  ? 'Reset all'
                  : hasFilters
                    ? 'Clear filters'
                    : 'Clear search'}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Right-aligned active pills + result count */}
      <div className="flex flex-wrap items-center gap-2">
        {stateFilter && (
          <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-brand-50 px-2.5 py-1 text-xs font-medium text-navy-900">
            <span className="text-slate-500 font-normal">State:</span>
            {stateFilter}
            <button
              type="button"
              onClick={() => onStateChange('')}
              aria-label={`Remove state filter ${stateFilter}`}
              className="ml-0.5 rounded-full p-0.5 text-brand-600 hover:bg-brand-100 transition-colors"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </span>
        )}

        {statusFilter && (
          <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-brand-50 px-2.5 py-1 text-xs font-medium text-navy-900">
            <span className="text-slate-500 font-normal">Status:</span>
            {statusFilter}
            <button
              type="button"
              onClick={() => onStatusChange('')}
              aria-label={`Remove status filter ${statusFilter}`}
              className="ml-0.5 rounded-full p-0.5 text-brand-600 hover:bg-brand-100 transition-colors"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </span>
        )}

        {!isEmptySearch && (
          <span
            aria-live="polite"
            className="text-xs font-medium text-slate-600 lg:ml-2 tabular-nums"
          >
            <span className="font-semibold text-navy-900">
              {totalMatches.toLocaleString('en-IN')}
            </span>{' '}
            {totalMatches === 1 ? 'result' : 'results'}
          </span>
        )}
      </div>
    </div>
  );
}
