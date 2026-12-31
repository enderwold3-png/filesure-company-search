import { Search, History, Hash, Sparkles } from 'lucide-react';

export default function EmptyState({ exampleQueries, onSelectExample, totalRecords }) {
  return (
    <section
      aria-label="Search guidance"
      className="rounded-2xl border border-slate-200 bg-white px-6 py-10 sm:px-10 sm:py-12 shadow-xs"
    >
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
          <Search className="h-6 w-6" aria-hidden="true" />
        </div>

        <h2 className="text-lg sm:text-xl font-semibold text-navy-900">
          Start searching {totalRecords > 0 ? `${totalRecords.toLocaleString('en-IN')} ` : ''}registered companies
        </h2>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Enter a registered company name, former name, or CIN above — or select a
          State or Status filter to browse matching records.
        </p>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-navy-900">
              <Sparkles className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
              Fuzzy Name Search
            </div>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Minor typos and shortened names like &ldquo;Pvt Ltd&rdquo; still surface accurate matches.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-navy-900">
              <History className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
              Previous Names
            </div>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Locate entities even when searched using an older registered name.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-navy-900">
              <Hash className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
              CIN Lookup
            </div>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Paste a full or partial registration number to jump straight to the record.
            </p>
          </div>
        </div>

        {exampleQueries.length > 0 && (
          <div className="mt-7 pt-6 border-t border-slate-100">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-3">
              Try an example from this dataset
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {exampleQueries.map((example) => (
                <button
                  key={`${example.hint}-${example.query}`}
                  type="button"
                  onClick={() => onSelectExample(example.query)}
                  className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-navy-900 shadow-2xs transition hover:border-brand-500 hover:bg-brand-50/60 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                >
                  <span className={example.hint === 'CIN lookup' ? 'font-mono' : ''}>
                    {example.label}
                  </span>
                  <span className="text-[11px] font-normal text-slate-400 group-hover:text-brand-600">
                    {example.hint}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
