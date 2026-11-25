/**
 * Segmented control toggling between the By Mineral and By Month views.
 */
import type { ProductionView } from './productionUtils';

const OPTIONS: { value: ProductionView; label: string }[] = [
  { value: 'mineral', label: 'By Mineral' },
  { value: 'month', label: 'By Month' },
];

export function ViewSwitch({ view, onChange }: { view: ProductionView; onChange: (v: ProductionView) => void }) {
  return (
    <div role="radiogroup" aria-label="Monthly production view" className="inline-flex rounded-lg bg-asm-canvas p-1 self-start">
      {OPTIONS.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={view === o.value}
          onClick={() => onChange(o.value)}
          className={`h-9 px-4 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-asm-green ${view === o.value ? 'bg-[#00A08A] text-white' : 'text-asm-muted hover:text-asm-ink'}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
