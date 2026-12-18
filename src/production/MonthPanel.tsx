/**
 * "By Month" row: one submitted report (or a Due month) with its action.
 */
import { MonthPill } from './ProductionBadges';
import { MONTHS } from './productionUtils';
import { useTranslation } from 'react-i18next';

export function MonthPanel({ month, year, status, label, onView }: {
  month: number;
  year: number;
  status: 'submitted' | 'due';
  label?: string;
  onView: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="rounded-xl border border-asm-line bg-white flex items-center gap-4 px-5 py-4">
      <div className="flex-1 min-w-0 flex flex-col">
        <span className="font-semibold">{MONTHS[month - 1]} {year}</span>
        {label && <span className="text-[10px] font-normal text-asm-muted break-words">{label}</span>}
      </div>
      <div className="shrink-0"><MonthPill status={status} /></div>
      {status === 'submitted' ? (
        <button type="button" onClick={onView}
          className="shrink-0 h-9 px-4 rounded-md border border-asm-green text-[#018A38] font-medium hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green">
          View
        </button>
      ) : (
        <button type="button" disabled
          className="shrink-0 h-9 px-4 inline-flex items-center gap-1.5 rounded-md border border-asm-green text-[#018A38] font-medium opacity-50 cursor-not-allowed">
          {t("notify", "Notify")}
        </button>
      )}
    </div>
  );
}
