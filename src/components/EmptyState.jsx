import { Search, History, Hash, Sparkles, ArrowUpRight } from 'lucide-react';

export default function EmptyState({ exampleQueries, onSelectExample, totalRecords }) {
  return (
    <section
      aria-label="Search guidance"
      className="rounded-2xl border border-slate-200 bg-white px-5 py-8 sm:px-10 sm:py-10 shadow-2xs"
    >
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-brand-50 text-brand-600">
          <Search className="h-5 w-5" aria-hidden="true" />
        </div>

        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-navy-900">
          Search across {totalRecords > 0 ? `${totalRecords.toLocaleString('en-IN')} ` : ''}Indian corporate records
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
          Enter a registered name, former name, or CIN above — or filter directly by
          State and Status to inspect matching entities.
        </p>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-navy-900">
              <Sparkles className="h-3.5 w-3.5 text-brand-600 shrink-0" aria-hidden="true" />
              Typo &amp; Suffix Tolerant
            </div>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Matches minor spelling mistakes and legal variations like &ldquo;Pvt Ltd&rdquo; vs &ldquo;Private Limited&rdquo;.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-navy-900">
              <History className="h-3.5 w-3.5 text-brand-600 shrink-0" aria-hidden="true" />
              Previous Name Tracing
            </div>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Search using an older company name and immediately see the current registered entity.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-navy-900">
              <Hash className="h-3.5 w-3.5 text-brand-600 shrink-0" aria-hidden="true" />
              CIN &amp; Disambiguation
            </div>
            <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
              Look up full or partial CINs and compare similar company names side by side.
            </p>
          </div>
        </div>

        {exampleQueries.length > 0 && (
          <div className="mt-7 pt-6 border-t border-slate-100">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Try a sample lookup from this dataset
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {exampleQueries.map((example) => (
                <button
                  key={`${example.hint}-${example.query}`}
                  type="button"
                  onClick={() => onSelectExample(example.query)}
                  className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-navy-900 shadow-2xs transition-colors hover:border-brand-500/60 hover:bg-brand-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
                >
                  <span className={example.hint === 'CIN lookup' ? 'font-mono' : ''}>
                    {example.label}
                  </span>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 group-hover:bg-blue-100/70 group-hover:text-brand-600">
                    {example.hint}
                  </span>
                  <ArrowUpRight className="h-3 w-3 text-slate-400 group-hover:text-brand-600" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
