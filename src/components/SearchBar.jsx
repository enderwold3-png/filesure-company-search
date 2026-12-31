import { useEffect, useRef } from 'react';
import { X, AlertCircle } from 'lucide-react';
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

  const handleSubmit = (event) => {
    event.preventDefault();
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="w-full" role="search">
      <label htmlFor="company-search-input" className="sr-only">
        Search by registered company name, previous name, or CIN
      </label>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1 flex items-center">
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
            placeholder="Type a company name, previous name, or CIN..."
            className="w-full rounded-[8px] border-2 border-[#A5B4FC] bg-white py-3.5 pl-4 pr-20 text-sm sm:text-base text-[#1E293B] placeholder:text-[#475569]/75 transition-colors hover:border-[#4F46E5] focus:border-[#4F46E5] focus:outline-none focus:ring-4 focus:ring-[#4F46E5]/15 disabled:cursor-not-allowed disabled:bg-white/70"
          />

          {value && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="absolute right-3 inline-flex items-center gap-1 rounded-[6px] px-2 py-1 text-xs font-medium text-[#4F46E5] transition-colors hover:bg-[#EEF0FF] hover:text-[#4338CA] focus:outline-none"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={disabled}
          className="fs-btn-primary shrink-0 px-7 py-3.5 text-sm sm:text-base font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]/50 disabled:opacity-60"
        >
          Search
        </button>
      </div>

      {wasTruncated && (
        <p className="mt-2.5 flex items-center justify-center gap-1.5 text-xs text-amber-700 font-medium">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Search input trimmed to {MAX_QUERY_LENGTH} characters for matching.
        </p>
      )}
    </form>
  );
}
