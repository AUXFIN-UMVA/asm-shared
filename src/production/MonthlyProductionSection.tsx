/**
 * Monthly production card with the view switch and either the mineral or month panels.
 */
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { MineralPanel } from "./MineralPanel";
import { MonthPanel } from "./MonthPanel";
import type { MonthLine, ProductionView } from "./productionUtils";
import type { MineralProduction, ProductionMonth } from "./types";

export function MonthlyProductionSection({
  year,
  view,
  minerals,
  monthLines,
  onViewMineralMonth,
  onReportMineralMonth,
  onViewMonth,
  initialRecords = 4,
  recordsPerPage = 4,
  mineralInitialRecords = 4,
  mineralRecordsPerPage = 4,
}: {
  year: number;
  view: ProductionView;
  onViewChange: (v: ProductionView) => void;
  minerals: MineralProduction[];
  monthLines: MonthLine[];
  onViewMineralMonth: (
    mineral: MineralProduction,
    month: ProductionMonth,
  ) => void;
  onReportMineralMonth?: (
    mineral: MineralProduction,
    month: ProductionMonth,
  ) => void;
  onViewMonth: (line: MonthLine) => void;
  initialRecords?: number;
  recordsPerPage?: number;
  mineralInitialRecords?: number;
  mineralRecordsPerPage?: number;
}) {
  const [visibleCount, setVisibleCount] = useState(initialRecords);
  const { t } = useTranslation();

  // Reset visible count when view or initial record count changes
  useEffect(() => {
    setVisibleCount(initialRecords);
  }, [view, initialRecords]);

  // Determine which data array to use based on view
  const dataArray = view === "mineral" ? minerals : monthLines;
  const totalRecords = dataArray.length;

  // Slice the data to show only visible records
  const visibleData = dataArray.slice(0, visibleCount);

  // Calculate button visibility
  const canShowMore = visibleCount < totalRecords;
  const canShowLess = visibleCount > initialRecords;

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + recordsPerPage, totalRecords));
  };

  const handleShowLess = () => {
    setVisibleCount((prev) => Math.max(prev - recordsPerPage, initialRecords));
  };

  return (
    <section className="bg-white rounded-xl sm:rounded-2xl border border-asm-line shadow-sm p-3 sm:p-4 md:p-5 flex flex-col gap-3 sm:gap-4 min-w-0">
      {/* <ViewSwitch view={view} onChange={onViewChange} /> */}
      {minerals.length ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 min-w-0">
            {view === "mineral"
              ? (visibleData as MineralProduction[]).map((m) => (
                  <MineralPanel
                    key={m.name}
                    mineral={m}
                    year={year}
                    initialRecords={mineralInitialRecords}
                    recordsPerPage={mineralRecordsPerPage}
                    onView={(month) => onViewMineralMonth(m, month)}
                    onReport={
                      onReportMineralMonth
                        ? (month) => onReportMineralMonth(m, month)
                        : undefined
                    }
                  />
                ))
              : (visibleData as MonthLine[]).map((p) => (
                  <MonthPanel
                    key={p.key}
                    month={p.month}
                    year={year}
                    status={p.status}
                    label={p.label}
                    onView={() => onViewMonth(p)}
                  />
                ))}
          </div>

          {/* Pagination controls */}
          {(canShowMore || canShowLess) && (
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-1 sm:mt-2">
              {canShowLess && (
                <button
                  type="button"
                  onClick={handleShowLess}
                  className="h-8 sm:h-9 px-3 sm:px-6 rounded-md border border-asm-green text-[#018A38] text-xs sm:text-sm font-medium hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green transition-colors"
                >
                  {t("show_less", "Show Less")}
                </button>
              )}
              {canShowMore && (
                <button
                  type="button"
                  onClick={handleShowMore}
                  className="h-8 sm:h-9 px-3 sm:px-6 rounded-md border border-asm-green text-[#018A38] text-xs sm:text-sm font-medium hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green transition-colors"
                >
                  {t("show_more_production_cards", "Show More")}
                </button>
              )}
            </div>
          )}
        </>
      ) : (
        <p className="text-sm text-asm-muted">
          {t(
            "no_production_reports_submitted_for_year",
            "No production reports have been submitted for {{year}} yet.",
            { year },
          )}
        </p>
      )}
    </section>
  );
}
