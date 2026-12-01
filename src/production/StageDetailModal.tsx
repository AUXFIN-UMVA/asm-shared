/**
 * Stage-by-stage breakdown (quantity and mineral content) for one submitted month.
 * Editing controls (consistency, comments, documents, quantity validation) render only
 * when their callbacks are supplied, so the read-only view keeps working unchanged.
 */
import type { ProductionStage } from './types';
import { DetailModal } from './ProductionBadges';
import { MONTHS } from './productionUtils';

const STAGE_TONE: Record<string, string> = {
  mining: 'bg-[#00A08A]',
  concentration: 'bg-[#8B7FF0]',
};

export const CONSISTENT = 'consistent';
export const NOT_CONSISTENT = 'not_consistent';

export interface StageDetailModalProps {
  title: string;
  month: number;
  year: number;
  stages: ProductionStage[];
  onClose: () => void;
  /** Selected consistency answer: CONSISTENT, NOT_CONSISTENT or '' when unanswered. */
  consistencyValue?: string;
  onConsistencyChange?: (value: string) => void;
  comments?: string;
  onCommentsChange?: (value: string) => void;
  documents?: Blob[];
  onDocumentsChange?: (documents: Blob[]) => void;
  /** Called with the stage's index in `stages` when the user opens quantity validation for it. */
  onValidateQuantity?: (stageIndex: number, stage: ProductionStage) => void;
}

const SECTION_CLASS = 'px-5 py-4 border-t border-asm-line bg-white';
const LABEL_CLASS = 'text-sm font-medium text-gray-700';

export function StageDetailModal({
  title,
  month,
  year,
  stages,
  onClose,
  consistencyValue,
  onConsistencyChange,
  comments,
  onCommentsChange,
  documents,
  onDocumentsChange,
  onValidateQuantity,
}: StageDetailModalProps) {
  const showConsistency = Boolean(onConsistencyChange);
  const showComments = Boolean(onCommentsChange);
  const showDocuments = Boolean(onDocumentsChange);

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
                {onValidateQuantity && (
                  <button
                    type="button"
                    onClick={() => onValidateQuantity(idx, st)}
                    className="mt-1 text-xs font-semibold text-[#00A08A] underline underline-offset-2 hover:text-[#007F6F] focus:outline-none focus:ring-2 focus:ring-[#00A08A] rounded"
                  >
                    Validate quantity
                  </button>
                )}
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

      {showConsistency && (
        <div className={`${SECTION_CLASS} space-y-2`}>
          <p className={LABEL_CLASS}>Is the production consistent with Reporting?</p>
          <div className="flex gap-4">
            {[
              { value: CONSISTENT, label: 'Consistent' },
              { value: NOT_CONSISTENT, label: 'Not consistent' },
            ].map((opt) => (
              <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="stage-consistency"
                  value={opt.value}
                  checked={consistencyValue === opt.value}
                  onChange={() => onConsistencyChange?.(opt.value)}
                  className="w-4 h-4 accent-[#00A08A]"
                />
                <span className="text-sm text-gray-700">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {showComments && (
        <div className={`${SECTION_CLASS} space-y-2`}>
          <label htmlFor="stage-detail-comments" className={LABEL_CLASS}>Comments</label>
          <textarea
            id="stage-detail-comments"
            value={comments ?? ''}
            onChange={(e) => onCommentsChange?.(e.target.value)}
            placeholder="Enter your notes here..."
            rows={3}
            className="w-full rounded-md border border-asm-line bg-white p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#00A08A]"
          />
        </div>
      )}

      {showDocuments && (
        <div className={`${SECTION_CLASS} space-y-2`}>
          <label htmlFor="stage-detail-documents" className={LABEL_CLASS}>Supporting documents</label>
          <input
            id="stage-detail-documents"
            type="file"
            multiple
            accept="application/pdf,image/*"
            onChange={(e) => {
              const picked = Array.from(e.target.files ?? []);
              if (picked.length > 0) onDocumentsChange?.([...(documents ?? []), ...picked]);
              e.target.value = '';
            }}
            className="block w-full text-sm text-gray-700"
          />
          {documents && documents.length > 0 && (
            <p className="text-xs text-asm-muted">{documents.length} document(s) attached</p>
          )}
        </div>
      )}
    </DetailModal>
  );
}
