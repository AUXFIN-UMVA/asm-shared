/**
 * Monthly production card with the view switch and either the mineral or month panels.
 */
import type { MineralProduction, ProductionMonth } from './types';
import { MineralPanel } from './MineralPanel';
import { MonthPanel } from './MonthPanel';
import { ViewSwitch } from './ViewSwitch';
import type { MonthLine, ProductionView } from './productionUtils';

export function MonthlyProductionSection({ year, view, onViewChange, minerals, monthLines, onViewMineralMonth, onViewMonth }: {
  year: number;
  view: ProductionView;
  onViewChange: (v: ProductionView) => void;
  minerals: MineralProduction[];
  monthLines: MonthLine[];
  onViewMineralMonth: (mineral: MineralProduction, month: ProductionMonth) => void;
  onViewMonth: (line: MonthLine) => void;
}) {
  return (
    <section className="bg-white rounded-2xl border border-asm-line shadow-sm p-5 flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Monthly Production ({year})</h2>
        <ViewSwitch view={view} onChange={onViewChange} />
      </div>
      {minerals.length ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {view === 'mineral'
            ? minerals.map((m) => (
              <MineralPanel key={m.name} mineral={m} year={year}
                onView={(month) => onViewMineralMonth(m, month)} />
            ))
            : monthLines.map((p) => (
              <MonthPanel key={p.key} month={p.month} year={year} status={p.status} label={p.label}
                onView={() => onViewMonth(p)} />
            ))}
        </div>
      ) : (
        <p className="text-sm text-asm-muted">No production reports have been submitted for {year} yet.</p>
      )}
    </section>
  );
}
