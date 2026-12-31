import { ShieldCheck } from 'lucide-react';

export default function Header({ totalRecords, onBrandClick }) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#A5B4FC] bg-[#C7D2FE] text-[#1E1B4B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBrandClick}
            className="inline-flex items-center gap-2.5 text-left rounded-[8px] py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/50"
          >
            <ShieldCheck className="h-5 w-5 text-[#1E1B4B] shrink-0" aria-hidden="true" />
            <span className="text-lg font-bold tracking-tight text-[#1E1B4B]">
              FileSure
            </span>
          </button>

          <nav aria-label="Header navigation" className="flex items-center gap-5 sm:gap-7 text-sm font-medium text-[#1E1B4B]">
            <button
              type="button"
              onClick={onBrandClick}
              className="hover:text-[#4F46E5] transition-colors focus:outline-none"
            >
              Search
            </button>
            <span className="hidden sm:inline text-[#1E1B4B]/70 tabular-nums">
              {totalRecords > 0 ? `${totalRecords.toLocaleString('en-IN')} companies` : 'Registry'}
            </span>
          </nav>
        </div>
      </div>
    </header>
  );
}
