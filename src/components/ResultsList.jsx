import { Layers } from 'lucide-react';
import ResultCard from './ResultCard.jsx';

export default function ResultsList({ results, query }) {
  const duplicateVisibleCount = results.filter((r) => r.duplicateNameCount > 1).length;

  return (
    <section aria-label="Search results" className="space-y-3">
      {duplicateVisibleCount > 0 && (
        <div className="flex items-center gap-2 rounded-lg border border-blue-200/80 bg-brand-50/70 px-3.5 py-2.5 text-xs text-navy-900">
          <Layers className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
          <span>
            Some companies in these results share identical names — compare{' '}
            <span className="font-semibold">CIN</span>,{' '}
            <span className="font-semibold">State</span>,{' '}
            <span className="font-semibold">Incorporation Date</span>, and{' '}
            <span className="font-semibold">Status</span> to tell them apart.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-3">
        {results.map((entry) => (
          <ResultCard key={entry.company.id} entry={entry} query={query} />
        ))}
      </div>
    </section>
  );
}
