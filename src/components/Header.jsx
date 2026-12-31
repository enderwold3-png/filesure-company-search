import { ShieldCheck } from 'lucide-react';

export default function Header({ totalRecords, onBrandClick }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/90 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand Identity */}
          <button
            type="button"
            onClick={onBrandClick}
            className="group flex items-center gap-3 min-w-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 rounded-lg py-1 pr-2"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-white shadow-2xs ring-1 ring-navy-950/10 transition-colors group-hover:bg-navy-800">
              <ShieldCheck className="h-5 w-5 text-blue-200" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-bold tracking-tight text-navy-900">
                  FileSure
                </span>
                <span className="hidden sm:inline-block h-4 w-px bg-slate-200" aria-hidden="true" />
                <span className="hidden sm:inline text-xs font-medium text-slate-500">
                  Company Search
                </span>
              </div>
              <p className="sm:hidden text-[11px] font-medium text-slate-500 truncate">
                Indian Company Search
              </p>
            </div>
          </button>

          {/* Minimal Registry Status & Navigation */}
          <nav aria-label="Registry status" className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium text-navy-900 bg-slate-100/80">
              Registry Lookup
            </span>

            {totalRecords > 0 && (
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {totalRecords.toLocaleString('en-IN')}
                  <span className="hidden sm:inline"> companies indexed</span>
                  <span className="sm:hidden"> companies</span>
                </span>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
