import { getStatusStyle } from '../utils/formatters.js';

export default function StatusBadge({ status }) {
  const label = status || 'Unknown';
  const style = getStatusStyle(status);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${style.pill}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${style.dot}`} aria-hidden="true" />
      {label}
    </span>
  );
}
