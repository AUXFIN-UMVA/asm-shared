/**
 * "By Mineral" card: month-by-month status table for one mineral.
 */
import { ArrowDown, ArrowUp, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { MonthPill } from "./ProductionBadges";
import { MONTHS } from "./productionUtils";
import type { MineralProduction, ProductionMonth } from "./types";

export function MineralPanel({
  mineral,
  year,
  onView,
  onReport,
  initialRecords = 4,
  recordsPerPage = 4,
}: {
  mineral: MineralProduction;
  year: number;
  onView: (month: ProductionMonth) => void;
  onReport?: (month: ProductionMonth) => void;
  initialRecords?: number;
  recordsPerPage?: number;
}) {
  const [visibleCount, setVisibleCount] = useState(initialRecords);
  const { t } = useTranslation();

  useEffect(() => {
    setVisibleCount(initialRecords);
  }, [initialRecords, mineral.name]);

  // Get filtered and sorted months
  const allMonths = [...mineral.monthly]
    .filter((m) => m.status !== "upcoming")
    .sort((a, b) => b.month - a.month);

  const totalRecords = allMonths.length;
  const visibleMonths = allMonths.slice(0, visibleCount);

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
    <div className="rounded-xl border border-asm-line overflow-hidden flex flex-col min-w-0">
      <div className="bg-[#00A08A] text-white px-3 sm:px-5 py-2.5 sm:py-3 text-base sm:text-lg font-semibold break-words">
        {mineral.name}
      </div>
      <table className="w-full max-w-full table-fixed border-collapse text-xs sm:text-sm">
        <colgroup>
          <col className="w-[30%] sm:w-[32%]" />
          <col className="w-[34%] sm:w-[36%]" />
          <col className="w-[36%] sm:w-[32%]" />
        </colgroup>
        <thead>
          <tr className="bg-[#E8EFEA] text-left text-[10px] sm:text-xs font-semibold tracking-wide sm:tracking-wider uppercase text-[#5F6B5F]">
            <th className="px-2 sm:px-4 py-2 sm:py-2.5 font-semibold">
              {t("month", "Month")}
            </th>
            <th className="px-2 sm:px-4 py-2 sm:py-2.5 font-semibold">
              {t("status", "Status")}
            </th>
            <th className="px-2 sm:px-4 py-2 sm:py-2.5 font-semibold text-right">
              {t("action", "Action")}
            </th>
          </tr>
        </thead>
        <tbody>
          {visibleMonths.map((m) => (
            <tr key={m.month} className="border-t border-asm-line align-top">
              <td
                className={`px-2 sm:px-4 py-2.5 sm:py-3 break-words ${
                  m.status === "due"
                    ? "font-semibold text-[#1F2A1F]"
                    : "text-[#5F6B5F]"
                }`}
              >
                {MONTHS[m.month - 1]} {year}
              </td>
              <td className="px-2 sm:px-4 py-2.5 sm:py-3">
                <span className="inline-flex flex-wrap items-center gap-1 sm:gap-1.5 max-w-full">
                  <MonthPill status={m.status} />
                  {m.verification === "consistent" && (
                    <CheckCircle2
                      size={17}
                      fill="currentColor"
                      stroke="#fff"
                      strokeWidth={2}
                      className="shrink-0 text-[#16A34A]"
                      aria-label={t(
                        "production_consistent",
                        "Production consistent",
                      )}
                    />
                  )}
                  {m.verification === "higher" && (
                    <ArrowUp
                      size={15}
                      className="shrink-0 text-[#B65151]"
                      aria-label={t("production_higher", "Production higher")}
                    />
                  )}
                  {m.verification === "lower" && (
                    <ArrowDown
                      size={15}
                      className="shrink-0 text-[#B65151]"
                      aria-label={t("production_lower", "Production lower")}
                    />
                  )}
                </span>
              </td>
              <td className="px-1.5 sm:px-4 py-2.5 sm:py-3 text-right">
                {m.status === "submitted" && (
                  <button
                    type="button"
                    onClick={() => onView(m)}
                    className="h-8 sm:h-9 max-w-full whitespace-nowrap px-1.5 sm:px-4 rounded-md border border-asm-green text-xs sm:text-sm font-medium text-[#018A38] hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green"
                  >
                    {t("view", "View")}
                  </button>
                )}
                {m.status === "due" && (
                  <button
                    type="button"
                    onClick={() => onReport?.(m)}
                    disabled={!onReport}
                    className={`h-8 sm:h-9 max-w-full whitespace-nowrap px-1.5 sm:px-4 inline-flex items-center justify-center rounded-md border border-asm-green text-xs sm:text-sm font-medium text-[#018A38] ${
                      onReport
                        ? "hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green"
                        : "opacity-50 cursor-not-allowed"
                    }`}
                  >
                    {t("notify", "Notify")}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination controls */}
      {(canShowMore || canShowLess) && (
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 py-2.5 sm:py-3 border-t border-asm-line">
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
              {t("show_more_production_records", "Show More")}
            </button>
          )}
        </div>
      )}

      <div className="mt-auto border-none  text-xs sm:text-sm text-[#1F2A1F]">
        <div className="w-full min-w-0 max-w-full overflow-hidden ">
          <div className="bg-[#E5F6F4] px-2.5 py-0.5 text-[10px] font-semibold leading-4 text-[#00A08A] sm:text-xs">
            {t("production_verification", "Production Verification")}
          </div>
          <ul className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 px-2.5 py-1.5 text-[10px] leading-4 sm:gap-x-4 sm:text-[11px]">
            <li className="inline-flex min-w-0 max-w-full items-center gap-1.5">
              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#C74646] text-white">
                <ArrowUp size={9} strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="min-w-0 break-words text-[#2D3B3D]">
                {t("production_higher_legend", "Production Higher")}
              </span>
            </li>
            <li className="inline-flex min-w-0 max-w-full items-center gap-1.5">
              <CheckCircle2
                size={15}
                fill="currentColor"
                stroke="#fff"
                strokeWidth={2}
                className="shrink-0 text-[#16A34A]"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words text-[#2D3B3D]">
                {t("production_consistent_legend", "Production Consistent")}
              </span>
            </li>
            <li className="inline-flex min-w-0 max-w-full items-center gap-1.5">
              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#C74646] text-white">
                <ArrowDown size={9} strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="min-w-0 break-words text-[#2D3B3D]">
                {t("production_lower_legend", "Production Lower")}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
