import { ShieldCheck } from 'lucide-react';

export default function Header({ totalRecords, onBrandClick }) {
  return (
    <header className="sticky top-0 z-20 border-b-2 border-[#A5B4FC] bg-[#C7D2FE] text-[#1E1B4B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand Identity */}
          <button
            type="button"
            onClick={onBrandClick}
            className="group flex items-center gap-3 min-w-0 text-left rounded-[8px] py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/50"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#1E1B4B] text-white transition-colors group-hover:bg-[#4338CA]">
              <ShieldCheck className="h-5 w-5 text-[#C7D2FE]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-bold tracking-tight text-[#1E1B4B]">
                  FileSure
                </span>
                <span className="hidden sm:inline-block h-4 w-px bg-[#1E1B4B]/25" aria-hidden="true" />
                <span className="hidden sm:inline text-xs font-medium text-[#1E1B4B]/80">
                  Company Search
                </span>
              </div>
              <p className="sm:hidden text-[11px] font-medium text-[#1E1B4B]/80 truncate">
                Indian Company Search
              </p>
            </div>
          </button>

          {/* Minimal Registry Status */}
          <nav aria-label="Registry status" className="flex items-center gap-2.5 shrink-0">
            <span className="hidden md:inline-flex items-center rounded-[8px] border border-[#1E1B4B]/15 bg-white/70 px-2.5 py-1 text-xs font-medium text-[#1E1B4B]">
              Registry Lookup
            </span>

            {totalRecords > 0 && (
              <div className="inline-flex items-center gap-2 rounded-[8px] border border-[#A5B4FC] bg-white px-3 py-1 text-xs font-semibold text-[#1E1B4B]">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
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
