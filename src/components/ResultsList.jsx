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
      {hasVisibleDuplicates && (
        <div className="fs-box flex items-start sm:items-center gap-2.5 px-4 py-3 text-xs text-[#1E293B]">
          <Layers className="h-4 w-4 shrink-0 mt-0.5 sm:mt-0 text-[#4F46E5]" aria-hidden="true" />
          <span>
            Multiple entities in these results share identical names — compare{' '}
            <span className="font-semibold text-[#1E1B4B]">CIN</span>,{' '}
            <span className="font-semibold text-[#1E1B4B]">State</span>,{' '}
            <span className="font-semibold text-[#1E1B4B]">Incorporation Date</span>, and{' '}
            <span className="font-semibold text-[#1E1B4B]">Status</span> to distinguish them.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.map((entry) => (
          <ResultCard key={entry.company.id} entry={entry} query={query} />
        ))}
      </div>
    </section>
  );
}
