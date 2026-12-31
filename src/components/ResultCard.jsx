import { useState } from 'react';
import { Copy, Check, History, MapPin, Calendar, Layers } from 'lucide-react';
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
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-slate-400 transition hover:bg-slate-100 hover:text-navy-900 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}

export default function ResultCard({ entry, query }) {
  const {
    company,
    matchReason,
    duplicateNameCount,
    duplicateInStateCount,
  } = entry;

  const isOldNameMatch = matchReason === 'old_name' || matchReason === 'both';

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs transition hover:border-blue-200 hover:shadow-sm">
      <div className="flex items-start justify-between gap-2.5">
        <h3 className="min-w-0 flex-1 text-base font-semibold text-navy-900 leading-snug break-words">
          {highlightText(company.name, query)}
        </h3>
        <div className="shrink-0">
          <StatusBadge status={company.status} />
        </div>
      </div>

      {duplicateNameCount > 1 && (
        <div className="mt-1.5">
          <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            <Layers className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
            {duplicateInStateCount > 1
              ? `${duplicateInStateCount} records with same name in ${company.state}`
              : `${duplicateNameCount} records share this name`}
          </span>
        </div>
      )}

      {company.oldName && (
        <div
          className={`mt-2.5 inline-flex max-w-full items-start gap-1.5 rounded-lg px-2.5 py-1.5 text-xs ${
            isOldNameMatch
              ? 'bg-brand-50 text-navy-900 border border-brand-100'
              : 'bg-slate-50 text-slate-600 border border-slate-200/70'
          }`}
        >
          <History
            className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
              isOldNameMatch ? 'text-brand-600' : 'text-slate-400'
            }`}
            aria-hidden="true"
          />
          <span className="break-words">
            <span className="font-medium">
              {isOldNameMatch ? 'Matched previous name: ' : 'Previously: '}
            </span>
            {highlightText(company.oldName, query)}
          </span>
        </div>
      )}

      <div className="mt-3.5 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div className="flex items-center justify-between gap-2 sm:col-span-2 rounded-lg bg-slate-50/80 px-2.5 py-1.5 border border-slate-200/60">
          <div className="min-w-0">
            <span className="text-[11px] uppercase tracking-wider text-slate-400 block">
              CIN / Registration No.
            </span>
            <span className="font-mono text-xs font-medium text-navy-900 break-all">
              {highlightText(company.companyNumber, query)}
            </span>
          </div>
          <CopyCinButton cin={company.companyNumber} />
        </div>

        <div className="flex items-center gap-1.5 text-slate-600">
          <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
          <span className="font-medium text-slate-800">{company.state || '—'}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-slate-600">
          <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Inc. {formatDate(company.incorporated)}</span>
          {company.paidUpCapitalInr !== null && (
            <>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500 whitespace-nowrap">
                {formatInrCompact(company.paidUpCapitalInr)}
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
