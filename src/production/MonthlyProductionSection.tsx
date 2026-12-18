/**
 * Monthly production card with the view switch and either the mineral or month panels.
 */
import { useState, useEffect } from 'react';
import type { MineralProduction, ProductionMonth } from './types';
import { MineralPanel } from './MineralPanel';
import { MonthPanel } from './MonthPanel';
import type { MonthLine, ProductionView } from './productionUtils';
import { useTranslation } from 'react-i18next';

const INITIAL_RECORDS = 4;
const RECORDS_PER_PAGE = 4;

export function MonthlyProductionSection({ year, view, minerals, monthLines, onViewMineralMonth, onReportMineralMonth, onViewMonth }: {
  year: number;
  view: ProductionView;
  onViewChange: (v: ProductionView) => void;
  minerals: MineralProduction[];
  monthLines: MonthLine[];
  onViewMineralMonth: (mineral: MineralProduction, month: ProductionMonth) => void;
  onReportMineralMonth?: (mineral: MineralProduction, month: ProductionMonth) => void;
  onViewMonth: (line: MonthLine) => void;
}) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_RECORDS);
  const { t } = useTranslation();

  // Reset visible count when view changes
  useEffect(() => {
    setVisibleCount(INITIAL_RECORDS);
  }, [view]);

  // Determine which data array to use based on view
  const dataArray = view === 'mineral' ? minerals : monthLines;
  const totalRecords = dataArray.length;

  // Slice the data to show only visible records
  const visibleData = dataArray.slice(0, visibleCount);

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
    <section className="bg-white rounded-2xl border border-asm-line shadow-sm p-5 flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">{t("monthly_production_year", "Monthly Production ({{year}})", { year })}</h2>
        {/* <ViewSwitch view={view} onChange={onViewChange} /> */}
      </div>
      {minerals.length ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {view === 'mineral'
              ? (visibleData as MineralProduction[]).map((m) => (
                <MineralPanel key={m.name} mineral={m} year={year}
                  onView={(month) => onViewMineralMonth(m, month)}
                  onReport={onReportMineralMonth ? (month) => onReportMineralMonth(m, month) : undefined} />
              ))
              : (visibleData as MonthLine[]).map((p) => (
                <MonthPanel key={p.key} month={p.month} year={year} status={p.status} label={p.label}
                  onView={() => onViewMonth(p)} />
              ))}
          </div>

          {/* Pagination controls */}
          {(canShowMore || canShowLess) && (
            <div className="flex justify-center gap-3 mt-2">
              {canShowLess && (
                <button
                  type="button"
                  onClick={handleShowLess}
                  className="h-9 px-6 rounded-md border border-asm-green text-[#018A38] font-medium hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green transition-colors"
                >
                  {t("show_less", "Show Less")}
                </button>
              )}
              {canShowMore && (
                <button
                  type="button"
                  onClick={handleShowMore}
                  className="h-9 px-6 rounded-md border border-asm-green text-[#018A38] font-medium hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green transition-colors"
                >
                  {t("show_more_production_cards", "Show More")}
                </button>
              )}
            </div>
          )}
        </>
      ) : (
        <p className="text-sm text-asm-muted">{t("no_production_reports_submitted_for_year", "No production reports have been submitted for {{year}} yet.", { year })}</p>
      )}
    </section>
  );
}
