import { Layers } from 'lucide-react';
import ResultCard from './ResultCard.jsx';

export default function ResultsList({ results, query }) {
  const visibleNameCounts = new Map();
  for (const entry of results) {
    const key = entry.company.normalizedName;
    visibleNameCounts.set(key, (visibleNameCounts.get(key) || 0) + 1);
  }
  const hasVisibleDuplicates = Array.from(visibleNameCounts.values()).some(
    (count) => count > 1
  );

  return (
    <section aria-label="Search results" className="space-y-4">
      {/* Results Header Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-0.5">
        <p className="text-xs sm:text-sm font-medium text-[#475569]">
          Showing{' '}
          <span className="font-semibold text-[#1E293B] tabular-nums">
            {results.length.toLocaleString('en-IN')}
          </span>{' '}
          matching {results.length === 1 ? 'company' : 'companies'}
          {query ? (
            <>
              {' '}
              for <span className="font-semibold text-[#1E1B4B]">&ldquo;{query}&rdquo;</span>
            </>
          ) : null}
        </p>

        <span className="text-xs text-[#475569]">
          Sorted by relevance &amp; registry status
        </span>
      </div>

      {hasVisibleDuplicates && (
        <div className="fs-box flex items-start sm:items-center gap-2.5 px-4 py-3 text-xs text-[#1E293B] bg-[#C7D2FE]/45">
          <Layers className="h-4 w-4 shrink-0 mt-0.5 sm:mt-0 text-[#4F46E5]" aria-hidden="true" />
          <span>
            Multiple entities in these results share identical names — use{' '}
            <span className="font-semibold text-[#1E1B4B]">CIN</span>,{' '}
            <span className="font-semibold text-[#1E1B4B]">State</span>,{' '}
            <span className="font-semibold text-[#1E1B4B]">Incorporation Date</span>, and{' '}
            <span className="font-semibold text-[#1E1B4B]">Status</span> to distinguish them.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {results.map((entry) => (
          <ResultCard key={entry.company.id} entry={entry} query={query} />
        ))}
      </div>
    </section>
  );
}
