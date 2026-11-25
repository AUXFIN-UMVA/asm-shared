/**
 * Per-mineral annual totals for the selected year.
 */
import type { MineralProduction } from './types';
import { AnnualStatusBadge, DetailModal } from './ProductionBadges';

export function AnnualDetailModal({ year, minerals, onClose }: {
  year: number;
  minerals: MineralProduction[];
  onClose: () => void;
}) {
  return (
    <DetailModal titleId="annual-detail-title" eyebrow="Annual Production" title={String(year)} onClose={onClose}>
      <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-x-3 bg-[#E3F0EE] px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#5F6B5F]">
        <span>Mineral</span>
        <span>Status</span>
        <span className="text-right">Total</span>
      </div>
      <ul className="flex flex-col gap-3 p-4">
        {minerals.map((m) => (
          <li key={m.name} className="rounded-xl bg-white shadow-sm px-4 py-3 grid grid-cols-[1.4fr_1fr_1fr] items-center gap-x-3 text-sm">
            <span className="font-semibold break-words">{m.name}</span>
            <span>
              <AnnualStatusBadge calculated={m.annual.status === 'calculated'} />
            </span>
            <span className="text-right font-semibold">{m.annual.status === 'calculated' ? `${m.annual.total} ${m.annual.unit ?? ''}`.trim() : '—'}</span>
          </li>
        ))}
      </ul>
    </DetailModal>
  );
}
