/**
 * Annual totals card: per-mineral cards (By Mineral) or one summary row (By Month).
 * Owns the annual detail modal.
 */
import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import { AnnualDetailModal } from "./AnnualDetailModal";
import { AnnualStatusBadge } from "./ProductionBadges";
import {
  annualTotalText,
  isAnnualCalculated,
  type ProductionView,
} from "./productionUtils";
import type { MineralProduction } from "./types";

export function AnnualProductionSection({
  year,
  view,
  minerals,
}: {
  year: number;
  view: ProductionView;
  minerals: MineralProduction[];
}) {
  const [annualOpen, setAnnualOpen] = useState(false);

  if (minerals.length === 0) return null;

  const annualCalculated = isAnnualCalculated(minerals);

  return (
    <section className="bg-white rounded-2xl border border-asm-line shadow-sm p-5 flex flex-col gap-4">
      {/* <h2 className="text-lg font-semibold">Annual Production ({year})</h2> */}
      <h2 className="text-lg font-semibold">Annual Production</h2>

      {view === "mineral" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {minerals.map((m) => (
            <div
              key={m.name}
              className="rounded-xl border border-asm-line overflow-hidden flex flex-col"
            >
              <div className="bg-[#00A08A] text-white px-5 py-3 text-lg font-semibold">
                {m.name}
              </div>
              <div className="flex items-center justify-between px-5 py-4">
                <span className="font-semibold">{year}</span>
                <AnnualStatusBadge
                  calculated={m.annual.status === "calculated"}
                />
                <span className="font-semibold">
                  {m.annual.status === "calculated"
                    ? `${m.annual.total} ${m.annual.unit ?? ""}`.trim()
                    : "—"}
                </span>
              </div>
              {m.annual.status === "pending" && (
                <div className="mx-4 mb-4 rounded-lg bg-[#FCE3E3] px-4 py-3 flex gap-2 text-sm text-[#B65151]">
                  <AlertTriangle
                    size={16}
                    className="shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    No calculation yet. Please submit production reports from
                    all months in order to see the annual production.
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-asm-line bg-white flex items-center gap-4 px-5 py-4">
          <span className="flex-1 min-w-0 font-semibold">
            {year} · {minerals.length}{" "}
            {minerals.length === 1 ? "mineral" : "minerals"}
          </span>
          <span className="shrink-0 font-semibold">
            {annualTotalText(minerals)}
          </span>
          <AnnualStatusBadge
            calculated={annualCalculated}
            className="shrink-0"
          />
          <button
            type="button"
            onClick={() => setAnnualOpen(true)}
            className="shrink-0 h-9 px-4 rounded-md border border-asm-green text-[#018A38] font-medium hover:bg-asm-tint focus:outline-none focus:ring-2 focus:ring-asm-green"
          >
            View
          </button>
        </div>
      )}
      {annualOpen && (
        <AnnualDetailModal
          year={year}
          minerals={minerals}
          onClose={() => setAnnualOpen(false)}
        />
      )}
    </section>
  );
}
