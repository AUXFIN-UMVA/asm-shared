/**
 * "By Mineral" card: month-by-month status table for one mineral.
 */
import { useState } from 'react';
import { ExternalLink, Info } from 'lucide-react';
import type { MineralProduction, ProductionMonth } from './types';
import { MonthPill } from './ProductionBadges';
import { MONTHS } from './productionUtils';

const INITIAL_RECORDS = 4;
const RECORDS_PER_PAGE = 4;

export function MineralPanel({ mineral, year, onView, onReport }: {
  mineral: MineralProduction;
  year: number;
  onView: (month: ProductionMonth) => void;
  onReport?: (month: ProductionMonth) => void;
}) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_RECORDS);

  // Get filtered and sorted months
  const allMonths = [...mineral.monthly]
    .filter((m) => m.status !== 'upcoming')
    .sort((a, b) => b.month - a.month);

  const totalRecords = allMonths.length;
  const visibleMonths = allMonths.slice(0, visibleCount);

  // Calculate button visibility
  const canShowMore = visibleCount < totalRecords;
  const canShowLess = visibleCount > INITIAL_RECORDS;

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + RECORDS_PER_PAGE, totalRecords));
  };

  const handleShowLess = () => {
    setVisibleCount((prev) => Math.max(prev - RECORDS_PER_PAGE, INITIAL_RECORDS));
  };

  return (
    <div className="rounded-xl border border-asm-line overflow-hidden flex flex-col">
      <div className="bg-[#00A08A] text-white px-5 py-3 text-lg font-semibold">{mineral.name}</div>
      <table className="w-full table-fixed border-collapse text-sm">
        <colgroup>
          <col className="w-[45%]" />
          <col className="w-[25%]" />
          <col className="w-[30%]" />
        </colgroup>
        <thead>
          <tr className="bg-[#E8EFEA] text-left text-xs font-semibold tracking-wider uppercase text-[#5F6B5F]">
            <th className="px-4 py-2.5 font-semibold">Month</th>
            <th className="px-4 py-2.5 font-semibold">Status</th>
            <th className="px-4 py-2.5 font-semibold text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {visibleMonths.map((m) => (
            <tr key={m.month} className="border-t border-asm-line align-top">
              <td className="px-4 py-3 font-medium">{MONTHS[m.month - 1]} {year}</td>
              <td className="px-4 py-3"><MonthPill status={m.status} /></td>
              <td className="px-4 py-3 text-right">
                {m.status === 'submitted' && (
                  <button type="button" onClick={() => onView(m)}
                    className="h-9 px-4 rounded-md border border-asm-green text-[#018A38] font-medium hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green">
                    View
                  </button>
                )}
                {m.status === 'due' && (
                  <button type="button" onClick={() => onReport?.(m)} disabled={!onReport}
                    className={`h-9 px-4 inline-flex items-center gap-1.5 rounded-md border border-asm-green text-[#018A38] font-medium ${onReport ? 'hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green' : 'opacity-50 cursor-not-allowed'}`}>
                    Report <ExternalLink size={14} aria-hidden="true" />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination controls */}
      {(canShowMore || canShowLess) && (
        <div className="flex justify-center gap-3 py-3 border-t border-asm-line">
          {canShowLess && (
            <button
              type="button"
              onClick={handleShowLess}
              className="h-9 px-6 rounded-md border border-asm-green text-[#018A38] font-medium hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green transition-colors"
            >
              Show Less
            </button>
          )}
          {canShowMore && (
            <button
              type="button"
              onClick={handleShowMore}
              className="h-9 px-6 rounded-md border border-asm-green text-[#018A38] font-medium hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green transition-colors"
            >
              Show More
            </button>
          )}
        </div>
      )}

      <div className="mt-auto m-4 rounded-lg bg-asm-tint px-4 py-3 flex gap-2 text-sm text-[#147A3A]">
        <Info size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
        <span>Monthly returns are submitted to MOSES. Missing months are marked Due.</span>
      </div>
    </div>
  );
}
