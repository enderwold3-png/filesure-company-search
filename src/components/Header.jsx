import { ShieldCheck } from 'lucide-react';

export default function Header({ totalRecords }) {
  return (
    <header className="bg-navy-900 text-white border-b border-navy-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/20">
              <ShieldCheck className="h-5 w-5 text-blue-200" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-base sm:text-lg font-semibold tracking-tight text-white">
                  FileSure
                </span>
                <span className="hidden sm:inline text-white/30">|</span>
                <span className="hidden sm:inline text-sm font-medium text-blue-200">
                  Company Search
                </span>
              </div>
              <p className="sm:hidden text-xs text-blue-200 truncate">
                Company Search
              </p>
            </div>
          </div>

          {totalRecords > 0 && (
            <div className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 ring-1 ring-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>{totalRecords.toLocaleString('en-IN')} companies indexed</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
