/**
 * "By Mineral" card: month-by-month status table for one mineral.
 */
import {
  ArrowBigDown,
  ArrowBigUp,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
} from "lucide-react";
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
  }, [initialRecords, mineral]);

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
    <div className="rounded-xl border border-asm-line overflow-hidden flex flex-col">
      <div className="bg-[#00A08A] text-white px-5 py-3 text-lg font-semibold">
        {mineral.name}
      </div>
      <table className="w-full table-fixed border-collapse text-sm">
        <colgroup>
          <col className="w-[32%]" />
          <col className="w-[36%]" />
          <col className="w-[32%]" />
        </colgroup>
        <thead>
          <tr className="bg-[#E8EFEA] text-left text-xs font-semibold tracking-wider uppercase text-[#5F6B5F]">
            <th className="px-4 py-2.5 font-semibold">{t("month", "Month")}</th>
            <th className="px-4 py-2.5 font-semibold">
              {t("status", "Status")}
            </th>
            <th className="px-4 py-2.5 font-semibold text-right">
              {t("action", "Action")}
            </th>
          </tr>
        </thead>
        <tbody>
          {visibleMonths.map((m) => (
            <tr key={m.month} className="border-t border-asm-line align-top">
              <td
                className={`px-4 py-3 ${m.status === "due" ? "font-semibold text-[#1F2A1F]" : "text-[#5F6B5F]"}`}
              >
                {MONTHS[m.month - 1]} {year}
              </td>
              <td className="px-4 py-3">
                <span className="inline-flex flex-wrap items-center gap-1.5 max-w-full">
                  <MonthPill status={m.status} />
                  {m.verification === "consistent" && (
                    <CheckCircle2
                      size={19}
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
                      size={16}
                      className="shrink-0 text-[#B65151]"
                      aria-label={t("production_higher", "Production higher")}
                    />
                  )}
                  {m.verification === "lower" && (
                    <ArrowDown
                      size={16}
                      className="shrink-0 text-[#B65151]"
                      aria-label={t("production_lower", "Production lower")}
                    />
                  )}
                </span>
              </td>
              <td className="px-4 py-3 text-right">
                {m.status === "submitted" && (
                  <button
                    type="button"
                    onClick={() => onView(m)}
                    className="h-9 px-4 rounded-md border border-asm-green text-[#018A38] font-medium hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green"
                  >
                    {t("view", "View")}
                  </button>
                )}
                {m.status === "due" && (
                  <button
                    type="button"
                    onClick={() => onReport?.(m)}
                    disabled={!onReport}
                    className={`h-9 px-4 inline-flex items-center gap-1.5 rounded-md border border-asm-green text-[#018A38] font-medium ${onReport ? "hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green" : "opacity-50 cursor-not-allowed"}`}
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
        <div className="flex justify-center gap-3 py-3 border-t border-asm-line">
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
              {t("show_more_production_records", "Show More")}
            </button>
          )}
        </div>
      )}

      <div className="mt-auto border-t border-asm-line px-5 py-4 text-sm text-[#1F2A1F]">
        <div className="inline-block w-fit overflow-hidden rounded-md border border-asm-line">
          <div className="bg-[#00A08A] px-3 py-1.5 font-semibold text-white">
            {t("production_verification", "Production Verification")}
          </div>
          <ul className="space-y-1.5 px-3 py-2">
            <li className="flex items-center gap-2">
              <ArrowBigUp
                size={14}
                fill="currentColor"
                className="text-[#B65151]"
                aria-hidden="true"
              />
              {t("production_higher_legend", "Production Higher")}
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2
                size={16}
                fill="currentColor"
                stroke="#fff"
                strokeWidth={2}
                className="text-[#16A34A]"
                aria-hidden="true"
              />
              {t("production_consistent_legend", "Production Consistent")}
            </li>
            <li className="flex items-center gap-2">
              <ArrowBigDown
                size={14}
                fill="currentColor"
                className="text-[#B65151]"
                aria-hidden="true"
              />
              {t("production_lower_legend", "Production Lower")}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
