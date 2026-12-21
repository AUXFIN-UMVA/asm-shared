/**
 * Mine Sites Map card: title and fullscreen button in the header, a row of filter
 * selects, the map body and a fullscreen dialog. Same layout as the ministry dashboard.
 *
 * Presentational. The app owns data loading, the filter state and the map adapter:
 * it passes the filters, the subtitle, every visible string in `labels`, and a
 * `renderMap` function, so this component has no app hooks or translations.
 */
import { Suspense, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, X } from 'lucide-react';
import { Widget } from '../components/Widget';
import { useFocusTrap } from './useFocusTrap';

export interface MineSitesMapOption {
  value: string;
  label: string;
}

export interface MineSitesMapFilter {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: MineSitesMapOption[];
  /** Label of the "no filter" option, which has the value "all". Omit for no such option. */
  placeholder?: string;
  ariaLabel: string;
  /** 'header' places the select beside the title and fullscreen button. Default 'body'. */
  placement?: 'header' | 'body';
}

export interface MineSitesMapLabels {
  title: string;
  fullscreen: string;
  closeFullscreen: string;
  fullscreenDialog: string;
}

export interface MineSitesMapCardProps {
  labels: MineSitesMapLabels;
  subtitle?: string;
  filters: MineSitesMapFilter[];
  /** Renders the map for the current filters. Called for the card and for the fullscreen view. */
  renderMap: () => ReactNode;
  /** Shown while the map is not yet mounted or its chunk is loading. */
  fallback: ReactNode;
  /** False until the first paint, so the map is never the first thing rendered. */
  mapReady: boolean;
}

const selectClass =
  'text-[11px] border border-gray-200 rounded px-1.5 py-1 text-grey bg-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer w-[calc(50%-0.25rem)] md:w-auto';

const headerSelectClass =
  'text-xs font-medium border border-green-600 rounded-md px-2 py-1 text-green-800 bg-green-50 focus:outline-none focus:ring-1 focus:ring-green-600 cursor-pointer max-w-[9rem]';

function FilterSelect({
  filter,
  variant = 'body',
}: {
  filter: MineSitesMapFilter;
  variant?: 'header' | 'body';
}) {
  return (
    <select
      value={filter.value}
      onChange={(e) => filter.onChange(e.target.value)}
      aria-label={filter.ariaLabel}
      className={variant === 'header' ? headerSelectClass : selectClass}
    >
      {filter.placeholder && <option value="all">{filter.placeholder}</option>}
      {filter.options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function FilterRow({ filters }: { filters: MineSitesMapFilter[] }) {
  if (filters.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 mb-1">
      {filters.map((filter) => (
        <FilterSelect key={filter.id} filter={filter} />
      ))}
    </div>
  );
}

export function MineSitesMapCard({
  labels,
  subtitle,
  filters,
  renderMap,
  fallback,
  mapReady,
}: MineSitesMapCardProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const fullscreenRef = useRef<HTMLDivElement>(null);

  useFocusTrap(isFullscreen, fullscreenRef);

  const headerFilters = filters.filter((f) => f.placement === 'header');
  const bodyFilters = filters.filter((f) => f.placement !== 'header');

  return (
    <Widget
      title={labels.title}
      subtitle={subtitle}
      headerAction={
        <div className="flex items-center gap-2 shrink-0">
          {headerFilters.map((filter) => (
            <FilterSelect key={filter.id} filter={filter} variant="header" />
          ))}
          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="text-grey hover:text-black p-1 rounded-md transition-colors border-none bg-transparent cursor-pointer shrink-0"
            aria-label={labels.fullscreen}
          >
            <Maximize2 size={16} aria-hidden="true" />
          </button>
        </div>
      }
    >
      <FilterRow filters={bodyFilters} />
      <div className="flex-1 min-h-0 relative">
        {mapReady ? <Suspense fallback={fallback}>{renderMap()}</Suspense> : fallback}
      </div>

      {isFullscreen &&
        createPortal(
          <div
            ref={fullscreenRef}
            className="fixed inset-0 bg-black z-[9999] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={labels.fullscreenDialog}
          >
            <div className="flex flex-col gap-3 px-6 py-4 bg-white border-b border-gray-100">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-h4 font-semibold text-black">{labels.title}</h3>
                <div className="flex items-center gap-2">
                  {headerFilters.map((filter) => (
                    <FilterSelect key={filter.id} filter={filter} variant="header" />
                  ))}
                  <button
                    type="button"
                    data-close-fullscreen
                    onClick={() => setIsFullscreen(false)}
                    className="text-grey hover:text-black p-1 rounded-md transition-colors border-none bg-transparent cursor-pointer"
                    aria-label={labels.closeFullscreen}
                  >
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>
              </div>
              <FilterRow filters={bodyFilters} />
            </div>
            <div className="flex-1 relative overflow-hidden">
              {mapReady ? <Suspense fallback={fallback}>{renderMap()}</Suspense> : fallback}
            </div>
          </div>,
          document.body,
        )}
    </Widget>
  );
}
