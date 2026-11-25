/**
 * Stage-by-stage breakdown (quantity and mineral content) for one submitted month.
 */
import type { ProductionStage } from './types';
import { DetailModal } from './ProductionBadges';
import { MONTHS } from './productionUtils';

const STAGE_TONE: Record<string, string> = {
  mining: 'bg-[#00A08A]',
  concentration: 'bg-[#8B7FF0]',
};

export function StageDetailModal({ title, month, year, stages, onClose }: {
  title: string;
  month: number;
  year: number;
  stages: ProductionStage[];
  onClose: () => void;
}) {
  return (
    <DetailModal titleId="stage-detail-title" eyebrow={`${MONTHS[month - 1]} ${year}`} title={title} onClose={onClose}>
      <div className="grid grid-cols-[1fr_1fr_1.6fr] gap-x-3 bg-[#E3F0EE] px-5 py-3 text-xs font-semibold tracking-wider uppercase text-[#5F6B5F]">
        <span>Stage</span>
        <span>Quantity</span>
        <span>Minerals contained</span>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {stages.length === 0 && (
          <p className="px-2 py-6 text-center text-sm text-asm-muted">No metal content reported for this month.</p>
        )}
        {stages.map((st, idx) => (
          <div key={idx} className="rounded-xl bg-white shadow-sm overflow-hidden">
            <div className="grid grid-cols-[1fr_1fr_1.6fr]">
              <div className="p-4 flex items-start">
                <span className={`inline-flex px-3 py-1 rounded-md text-sm font-semibold text-white ${STAGE_TONE[(st.stage || '').toLowerCase()] ?? 'bg-[#00A08A]'}`}>
                  {st.stage || 'Production'}
                </span>
              </div>
              <div className="p-4 flex flex-col items-start gap-1.5 border-l border-asm-line">
                <span className="text-base">{st.quantity ?? '—'} {st.unit ?? ''}</span>
                <span className="inline-flex px-1.5 py-px rounded text-[10px] font-semibold text-white bg-[#00A08A]">Reported</span>
              </div>
              <ul className="flex flex-col border-l border-asm-line">
                {st.minerals.map((mc, i) => (
                  <li key={i} className={`px-4 py-2.5 text-sm ${i > 0 ? 'border-t border-asm-line' : ''}`}>
                    {mc.name} {mc.grade ?? '—'}% = <span className="font-bold">{mc.metal_content ?? '—'} {st.unit ?? ''}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </DetailModal>
  );
}
