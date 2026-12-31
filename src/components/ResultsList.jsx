import { Layers } from 'lucide-react';
import ResultCard from './ResultCard.jsx';

export default function ResultsList({ results, query }) {
  // Show the disambiguation banner only when 2+ returned results actually share the same name
  const visibleNameCounts = new Map();
  for (const entry of results) {
    const key = entry.company.normalizedName;
    visibleNameCounts.set(key, (visibleNameCounts.get(key) || 0) + 1);
  }
  const hasVisibleDuplicates = Array.from(visibleNameCounts.values()).some(
    (count) => count > 1
  );

  return (
    <section aria-label="Search results" className="space-y-3.5">
      {/* Results Header Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-0.5">
        <p className="text-xs font-medium text-slate-600">
          Showing{' '}
          <span className="font-semibold text-navy-900 tabular-nums">
            {results.length.toLocaleString('en-IN')}
          </span>{' '}
          matching {results.length === 1 ? 'company' : 'companies'}
          {query ? (
            <>
              {' '}
              for <span className="font-semibold text-navy-900">&ldquo;{query}&rdquo;</span>
            </>
          ) : null}
        </p>

        <span className="text-[11px] text-slate-400">
          Sorted by relevance &amp; registry status
        </span>
      </div>

      {hasVisibleDuplicates && (
        <div className="flex items-start sm:items-center gap-2 rounded-xl border border-blue-200/80 bg-brand-50/70 px-3.5 py-2.5 text-xs text-navy-900">
          <Layers className="h-3.5 w-3.5 shrink-0 mt-0.5 sm:mt-0 text-brand-600" aria-hidden="true" />
          <span>
            Multiple entities in these results share identical names — use{' '}
            <span className="font-semibold">CIN</span>,{' '}
            <span className="font-semibold">State</span>,{' '}
            <span className="font-semibold">Incorporation Date</span>, and{' '}
            <span className="font-semibold">Status</span> to distinguish them.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3.5">
        {results.map((entry) => (
          <ResultCard key={entry.company.id} entry={entry} query={query} />
        ))}
      </div>
    </section>
  );
}
