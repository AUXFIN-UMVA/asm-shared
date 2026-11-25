/**
 * "By Mineral" card: month-by-month status table for one mineral.
 */
import { ExternalLink, Info } from 'lucide-react';
import type { MineralProduction, ProductionMonth } from './types';
import { MonthPill } from './ProductionBadges';
import { MONTHS } from './productionUtils';

export function MineralPanel({ mineral, year, onView }: {
  mineral: MineralProduction;
  year: number;
  onView: (month: ProductionMonth) => void;
}) {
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
          {[...mineral.monthly]
            .filter((m) => m.status !== 'upcoming')
            .sort((a, b) => b.month - a.month)
            .map((m) => (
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
                    <button type="button" disabled
                      className="h-9 px-4 inline-flex items-center gap-1.5 rounded-md border border-asm-green text-[#018A38] font-medium opacity-50 cursor-not-allowed">
                      Report <ExternalLink size={14} aria-hidden="true" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      <div className="mt-auto m-4 rounded-lg bg-asm-tint px-4 py-3 flex gap-2 text-sm text-[#147A3A]">
        <Info size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
        <span>Monthly returns are submitted to MOSES. Missing months are marked Due.</span>
      </div>
    </div>
  );
}
