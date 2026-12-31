import { History, Layers } from 'lucide-react';
import ResultCard, { CopyCinButton } from './ResultCard.jsx';
import StatusBadge from './StatusBadge.jsx';
import { highlightText } from '../utils/highlightText.jsx';
import { formatDate, formatInrCompact } from '../utils/formatters.js';

export default function ResultsList({ results, query }) {
  const duplicateVisibleCount = results.filter((r) => r.duplicateNameCount > 1).length;

  return (
    <section aria-label="Search results" className="space-y-3">
      {/* Subtle contextual note when similar/duplicate names are present */}
      {duplicateVisibleCount > 0 && (
        <div className="flex items-center gap-2 rounded-lg border border-blue-100 bg-brand-50/60 px-3.5 py-2 text-xs text-navy-900">
          <Layers className="h-3.5 w-3.5 shrink-0 text-brand-600" aria-hidden="true" />
          <span>
            Some companies in these results share identical names — compare{' '}
            <span className="font-semibold">CIN</span>,{' '}
            <span className="font-semibold">State</span>,{' '}
            <span className="font-semibold">Incorporation Date</span>, and{' '}
            <span className="font-semibold">Status</span> to tell them apart.
          </span>
        </div>
      )}

      {/* Desktop Table View (lg and up) */}
      <div className="hidden lg:block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th scope="col" className="py-3.5 pl-5 pr-4 w-[38%]">
                  Company Name
                </th>
                <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                  CIN / Reg. Number
                </th>
                <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                  State
                </th>
                <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                  Incorporated
                </th>
                <th scope="col" className="py-3.5 px-4 whitespace-nowrap text-right">
                  Paid-up Capital
                </th>
                <th scope="col" className="py-3.5 pl-4 pr-5 whitespace-nowrap">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {results.map((entry) => {
                const {
                  company,
                  matchReason,
                  duplicateNameCount,
                  duplicateInStateCount,
                } = entry;
                const isOldNameMatch =
                  matchReason === 'old_name' || matchReason === 'both';

                return (
                  <tr
                    key={company.id}
                    className="group transition-colors hover:bg-brand-50/40"
                  >
                    <td className="py-4 pl-5 pr-4 align-top">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-navy-900 leading-snug break-words">
                          {highlightText(company.name, query)}
                        </span>
                        {duplicateNameCount > 1 && (
                          <span
                            title="Multiple companies in the dataset share this exact name"
                            className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 whitespace-nowrap"
                          >
                            {duplicateInStateCount > 1
                              ? `${duplicateInStateCount} in ${company.state}`
                              : `${duplicateNameCount} records`}
                          </span>
                        )}
                      </div>

                      {company.oldName && (
                        <div
                          className={`mt-1.5 inline-flex max-w-full items-start gap-1.5 rounded-md px-2 py-1 text-xs ${
                            isOldNameMatch
                              ? 'bg-brand-50 text-navy-900 border border-brand-100'
                              : 'text-slate-500'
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
                    </td>

                    <td className="py-4 px-4 align-top whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-xs font-medium text-slate-800 tracking-tight">
                          {highlightText(company.companyNumber, query)}
                        </span>
                        <CopyCinButton cin={company.companyNumber} />
                      </div>
                    </td>

                    <td className="py-4 px-4 align-top text-sm text-slate-700 whitespace-nowrap">
                      {company.state || '—'}
                    </td>

                    <td className="py-4 px-4 align-top text-xs text-slate-600 whitespace-nowrap tabular-nums">
                      {formatDate(company.incorporated)}
                    </td>

                    <td className="py-4 px-4 align-top text-xs text-slate-600 whitespace-nowrap text-right tabular-nums">
                      {formatInrCompact(company.paidUpCapitalInr)}
                    </td>

                    <td className="py-4 pl-4 pr-5 align-top whitespace-nowrap">
                      <StatusBadge status={company.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile & Tablet Card View (below lg) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:hidden">
        {results.map((entry) => (
          <ResultCard key={entry.company.id} entry={entry} query={query} />
        ))}
      </div>
    </section>
  );
}
