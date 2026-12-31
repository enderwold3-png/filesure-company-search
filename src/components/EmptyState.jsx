import { Search, History, Hash, Sparkles, ArrowUpRight } from 'lucide-react';

export default function EmptyState({ exampleQueries, onSelectExample, totalRecords }) {
  return (
    <section
      aria-label="Search guidance"
      className="fs-box p-6 sm:p-8 shadow-xs"
    >
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-[12px] border border-[#A5B4FC] bg-[#EEF0FF] text-[#4F46E5]">
          <Search className="h-5 w-5" aria-hidden="true" />
        </div>

        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#1E1B4B]">
          Search across {totalRecords > 0 ? `${totalRecords.toLocaleString('en-IN')} ` : ''}Indian corporate records
        </h2>
        <p className="mt-2 text-sm text-[#475569] leading-relaxed max-w-xl mx-auto">
          Enter a registered name, former name, or CIN above — or filter directly by
          State and Status to inspect matching entities.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="fs-box p-4 bg-[#EEF0FF]/45">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1E1B4B]">
              <Sparkles className="h-4 w-4 text-[#4F46E5] shrink-0" aria-hidden="true" />
              Typo &amp; Suffix Tolerant
            </div>
            <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
              Matches minor spelling mistakes and legal variations like &ldquo;Pvt Ltd&rdquo; vs &ldquo;Private Limited&rdquo;.
            </p>
          </div>

          <div className="fs-box p-4 bg-[#EEF0FF]/45">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1E1B4B]">
              <History className="h-4 w-4 text-[#4F46E5] shrink-0" aria-hidden="true" />
              Previous Name Tracing
            </div>
            <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
              Search using an older company name and immediately see the current registered entity.
            </p>
          </div>

          <div className="fs-box p-4 bg-[#EEF0FF]/45">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1E1B4B]">
              <Hash className="h-4 w-4 text-[#4F46E5] shrink-0" aria-hidden="true" />
              CIN &amp; Disambiguation
            </div>
            <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
              Look up full or partial CINs and compare similar company names side by side.
            </p>
          </div>
        </div>

        {exampleQueries.length > 0 && (
          <div className="mt-6 pt-6 border-t border-[#A5B4FC]/60">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-3">
              Try a sample lookup from this dataset
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {exampleQueries.map((example) => (
                <button
                  key={`${example.hint}-${example.query}`}
                  type="button"
                  onClick={() => onSelectExample(example.query)}
                  className="fs-btn-secondary group inline-flex items-center gap-2 px-3 py-1.5 text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/40"
                >
                  <span className={example.hint === 'CIN lookup' ? 'font-mono text-[#1E1B4B]' : 'text-[#1E1B4B]'}>
                    {example.label}
                  </span>
                  <span className="rounded-[6px] bg-[#EEF0FF] px-1.5 py-0.5 text-[10px] font-medium text-[#4F46E5] group-hover:bg-white">
                    {example.hint}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
