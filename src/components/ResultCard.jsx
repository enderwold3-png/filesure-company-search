import { useState } from 'react';
import { Copy, Check, History, MapPin, Calendar, Layers, Hash, IndianRupee } from 'lucide-react';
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
      title={copied ? 'Copied CIN' : 'Copy CIN'}
      aria-label={`Copy CIN ${cin}`}
      className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11px] font-medium text-slate-500 transition-colors hover:bg-blue-50 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          <span className="text-emerald-700">Copied</span>
        </>
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}

function getMatchTag(matchType, matchReason) {
  switch (matchType) {
    case 'cin-exact':
      return {
        label: 'Exact CIN match',
        tone: 'bg-blue-50 text-brand-600 border-blue-200',
      };
    case 'cin-prefix':
    case 'cin-partial':
      return {
        label: 'CIN match',
        tone: 'bg-blue-50 text-brand-600 border-blue-200',
      };
    case 'name-exact':
      return {
        label: 'Exact name match',
        tone: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      };
    case 'old-name-exact':
      return {
        label: 'Exact previous name match',
        tone: 'bg-brand-50 text-navy-900 border-blue-200',
      };
    case 'name-strong':
      return {
        label: 'Strong name match',
        tone: 'bg-slate-50 text-navy-800 border-slate-200',
      };
    case 'old-name-strong':
    case 'old-name-partial':
      return {
        label: 'Matched previous name',
        tone: 'bg-brand-50 text-navy-900 border-blue-200',
      };
    case 'name-partial':
      return {
        label: 'Partial name match',
        tone: 'bg-slate-50 text-slate-700 border-slate-200',
      };
    case 'name-fuzzy':
    case 'old-name-fuzzy':
      return {
        label:
          matchReason === 'old_name'
            ? 'Fuzzy previous name match'
            : 'Fuzzy spelling match',
        tone: 'bg-slate-50 text-slate-700 border-slate-200',
      };
    default:
      if (matchReason === 'old_name' || matchReason === 'both') {
        return {
          label: 'Matched previous name',
          tone: 'bg-brand-50 text-navy-900 border-blue-200',
        };
      }
      return null;
  }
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
    <article className="group rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs transition-colors hover:border-blue-300 hover:shadow-sm">
      {/* Top Row: Company Name + Match Badges + Status */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-base sm:text-[17px] font-semibold text-navy-900 leading-snug break-words">
            {highlightText(company.name, query)}
          </h3>

          {(matchTag || duplicateNameCount > 1) && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {matchTag && (
                <span
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${matchTag.tone}`}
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
        </div>

        <div className="shrink-0">
          <StatusBadge status={company.status} />
        </div>
      </div>

      {/* Previous Name Callout */}
      {company.oldName && (
        <div
          className={`mt-3 inline-flex max-w-full items-start gap-2 rounded-lg border px-3 py-2 text-xs ${
            isOldNameMatch
              ? 'border-blue-200 bg-brand-50 text-navy-900'
              : 'border-slate-200/80 bg-slate-50/80 text-slate-600'
          }`}
        >
          <History
            className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
              isOldNameMatch ? 'text-brand-600' : 'text-slate-400'
            }`}
            aria-hidden="true"
          />
          <span className="break-words leading-relaxed">
            <span className="font-semibold">
              {isOldNameMatch ? 'Previously known as: ' : 'Previous name: '}
            </span>
            {highlightText(company.oldName, query)}
          </span>
        </div>
      )}

      {/* Structured Corporate Metadata Strip */}
      <dl className="mt-4 pt-3.5 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-2.5 sm:gap-3 text-xs">
        <div className="col-span-2 sm:col-span-3 lg:col-span-5 flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3 py-2">
          <div className="min-w-0">
            <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              <Hash className="h-2.5 w-2.5" aria-hidden="true" />
              CIN / Reg. No.
            </dt>
            <dd className="mt-0.5 font-mono text-xs font-medium text-navy-900 break-all">
              {highlightText(company.companyNumber, query)}
            </dd>
          </div>
          <CopyCinButton cin={company.companyNumber} />
        </div>

        <div className="col-span-2 sm:col-span-1 lg:col-span-3 rounded-lg border border-slate-100 bg-slate-50/40 px-3 py-2">
          <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
            State
          </dt>
          <dd className="mt-0.5 font-medium text-slate-800">
            {company.state || '—'}
          </dd>
        </div>

        <div className="col-span-1 sm:col-span-1 lg:col-span-2 rounded-lg border border-slate-100 bg-slate-50/40 px-3 py-2">
          <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            <Calendar className="h-2.5 w-2.5" aria-hidden="true" />
            Incorporated
          </dt>
          <dd className="mt-0.5 font-medium text-slate-800 tabular-nums whitespace-nowrap">
            {formatDate(company.incorporated)}
          </dd>
        </div>

        <div className="col-span-1 sm:col-span-1 lg:col-span-2 rounded-lg border border-slate-100 bg-slate-50/40 px-3 py-2">
          <dt className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            <IndianRupee className="h-2.5 w-2.5" aria-hidden="true" />
            Paid-up Capital
          </dt>
          <dd className="mt-0.5 font-medium text-slate-800 tabular-nums whitespace-nowrap">
            {formatInrCompact(company.paidUpCapitalInr)}
          </dd>
        </div>
      </dl>
    </article>
  );
}
