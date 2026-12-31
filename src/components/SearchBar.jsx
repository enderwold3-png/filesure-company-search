import { useEffect, useRef } from 'react';
import { Search, X, AlertCircle } from 'lucide-react';
import { MAX_QUERY_LENGTH } from '../services/companySearch.js';

export default function SearchBar({
  value,
  onChange,
  onClear,
  wasTruncated,
  disabled,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      if (
        event.key === '/' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') {
          event.preventDefault();
          inputRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleClear = () => {
    onClear();
    inputRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && value) {
      event.preventDefault();
      handleClear();
    }
  };

  return (
    <div className="w-full">
      <label htmlFor="company-search-input" className="sr-only">
        Search by registered company name, previous name, or CIN
      </label>

      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-4 h-5 w-5 text-navy-700/70"
          aria-hidden="true"
        />

        <input
          ref={inputRef}
          id="company-search-input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          autoComplete="off"
          spellCheck="false"
          placeholder="Search by registered name, previous name, or CIN (e.g. Everline Foods Pvt Ltd)"
          className="w-full rounded-xl border border-slate-300 bg-white py-3.5 sm:py-4 pl-12 pr-24 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 shadow-2xs transition-colors hover:border-slate-400 focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-500/15 disabled:cursor-not-allowed disabled:bg-slate-50"
        />

        {value ? (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-3 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        ) : (
          <kbd
            aria-hidden="true"
            className="pointer-events-none hidden sm:inline-flex absolute right-3.5 items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-400"
          >
            /
          </kbd>
        )}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>
          Handles spelling typos, legal suffix variations (Pvt Ltd / Limited), former names, and CINs.
        </span>

        {wasTruncated && (
          <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Search input trimmed to {MAX_QUERY_LENGTH} characters for matching.
          </span>
        )}
      </div>
    </div>
  );
}
