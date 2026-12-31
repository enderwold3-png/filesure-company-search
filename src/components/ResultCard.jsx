import { useState } from 'react';
import { Copy, Check, History, MapPin, Calendar, Layers, Hash } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import { highlightText } from '../utils/highlightText.jsx';
import { formatDate, formatInrCompact } from '../utils/formatters.js';

export function CopyCinButton({ cin }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cin);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API can be unavailable in restricted contexts; fail quietly.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? 'Copied!' : 'Copy CIN'}
      aria-label={`Copy CIN ${cin}`}
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-slate-400 transition-colors hover:bg-blue-50 hover:text-navy-900 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}

function getMatchTag(matchType, matchReason) {
  if (matchType === 'cin-exact' || matchReason === 'cin') {
    return {
      label: matchType === 'cin-exact' ? 'Exact CIN match' : 'CIN match',
      tone: 'bg-blue-50 text-brand-600 border-blue-200',
    };
  }
  if (matchType === 'old-name-exact') {
    return {
      label: 'Exact previous name match',
      tone: 'bg-brand-50 text-navy-900 border-blue-200',
    };
  }
  if (matchReason === 'old_name' || matchReason === 'both') {
    return {
      label: 'Matched previous name',
      tone: 'bg-brand-50 text-navy-900 border-blue-200',
    };
  }
  if (matchType === 'name-fuzzy' || matchType === 'old-name-fuzzy') {
    return {
      label: 'Approximate spelling match',
      tone: 'bg-slate-50 text-slate-700 border-slate-200',
    };
  }
  return null;
}

export default function ResultCard({ entry, query }) {
  const {
    company,
    matchType,
    matchReason,
    duplicateNameCount,
    duplicateInStateCount,
  } = entry;

  const isOldNameMatch = matchReason === 'old_name' || matchReason === 'both';
  const matchTag = getMatchTag(matchType, matchReason);

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs transition-colors hover:border-brand-500/50 hover:bg-blue-50/15 hover:shadow-sm">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
        {/* Left: Company Identity & Previous Name */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="min-w-0 flex-1 text-base sm:text-[17px] font-semibold text-navy-900 leading-snug break-words">
              {highlightText(company.name, query)}
            </h3>
            <div className="shrink-0 lg:hidden">
              <StatusBadge status={company.status} />
            </div>
          </div>

          {/* Match reason & disambiguation pills */}
          {(matchTag || duplicateNameCount > 1) && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {matchTag && (
                <span
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${matchTag.tone}`}
                >
                  {matchTag.label}
                </span>
              )}

              {duplicateNameCount > 1 && (
                <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  <Layers className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                  {duplicateInStateCount > 1
                    ? `${duplicateInStateCount} records with same name in ${company.state}`
                    : `${duplicateNameCount} records share this name`}
                </span>
              )}
            </div>
          )}

          {/* Previous / Old Company Name */}
          {company.oldName && (
            <div
              className={`mt-2.5 inline-flex max-w-full items-start gap-2 rounded-lg px-3 py-1.5 text-xs ${
                isOldNameMatch
                  ? 'border border-blue-200 bg-brand-50 text-navy-900'
                  : 'border border-slate-200/80 bg-slate-50 text-slate-600'
              }`}
            >
              <History
                className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                  isOldNameMatch ? 'text-brand-600' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <span className="break-words">
                <span className="font-semibold">
                  {isOldNameMatch ? 'Previously known as: ' : 'Previous name: '}
                </span>
                {highlightText(company.oldName, query)}
              </span>
            </div>
          )}
        </div>

        {/* Right (Desktop) / Bottom (Mobile & Tablet): CIN, State, Metadata, Status */}
        <div className="flex flex-col gap-2.5 pt-3 border-t border-slate-100 lg:pt-0 lg:border-t-0 lg:w-80 lg:shrink-0 lg:items-end">
          <div className="hidden lg:block">
            <StatusBadge status={company.status} />
          </div>

          <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-1.5 w-full">
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                <Hash className="h-2.5 w-2.5" aria-hidden="true" />
                CIN / Registration No.
              </span>
              <span className="font-mono text-xs font-medium text-navy-900 break-all">
                {highlightText(company.companyNumber, query)}
              </span>
            </div>
            <CopyCinButton cin={company.companyNumber} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs text-slate-600 w-full lg:justify-end">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              {company.state || '—'}
            </span>

            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              <span>Inc. {formatDate(company.incorporated)}</span>
              {company.paidUpCapitalInr !== null && (
                <>
                  <span className="text-slate-300">•</span>
                  <span className="text-slate-500">
                    {formatInrCompact(company.paidUpCapitalInr)}
                  </span>
                </>
              )}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
