/**
 * Pure helpers shared by the production sections and detail views.
 */
import type { LicenseProduction, MineralProduction, ProductionStage } from './types';

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export type ProductionView = 'mineral' | 'month';

export type MonthLine = {
  key: string;
  month: number;
  status: 'submitted' | 'due';
  stages: ProductionStage[];
  label?: string;
};

/** True when every mineral has an annual calculation. */
export function isAnnualCalculated(minerals: MineralProduction[]): boolean {
  return minerals.length > 0 && minerals.every((m) => m.annual.status === 'calculated');
}

/** Totals per unit across all minerals, since minerals use different units (e.g. DMT, KGM). */
export function annualTotalText(minerals: MineralProduction[]): string {
  if (!isAnnualCalculated(minerals)) return '—';
  const byUnit = new Map<string, number>();
  for (const m of minerals) {
    const unit = m.annual.unit ?? '';
    byUnit.set(unit, (byUnit.get(unit) ?? 0) + m.annual.total);
  }
  return Array.from(byUnit.entries()).map(([unit, total]) => `${total} ${unit}`.trim()).join(' · ');
}

/**
 * By-month view: one line per report (newest first). A month without a report shows one Due line
 * when any mineral is due that month.
 */
export function buildMonthLines(minerals: MineralProduction[], reports: LicenseProduction['reports']): MonthLine[] {
  return Array.from(new Set(minerals.flatMap((m) => m.monthly.filter((x) => x.status !== 'upcoming').map((x) => x.month))))
    .sort((x, y) => y - x)
    .flatMap((month): MonthLine[] => {
      const monthReports = reports.filter((r) => r.month === month);
      if (monthReports.length) {
        return monthReports.map((r) => ({
          key: r.report_id, month, status: 'submitted', stages: r.stages, label: r.description,
        }));
      }
      const datas = minerals.flatMap((m) => m.monthly.filter((x) => x.month === month && x.status !== 'upcoming'));
      return datas.some((d) => d.status === 'due')
        ? [{ key: `due-${month}`, month, status: 'due', stages: [] }]
        : [];
    });
}
