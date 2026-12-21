import { useState } from 'react';
import type { LegendMode } from './types';

export interface MapLegendEntry {
  mineralType?: string;
  label: string;
  color: string;
  count: number;
}

export interface MapLegendProps {
  /** Mineral entries, shown in mineral mode. */
  entries: MapLegendEntry[];
  licensedCount?: number;
  unlicensedCount?: number;
  licenseColors: { licensed: string; unlicensed: string };
  showLicenseToggle?: boolean;
  legendMode?: LegendMode;
  onLegendModeChange?: (mode: LegendMode) => void;
}

export function MapLegend({
  entries,
  licensedCount = 0,
  unlicensedCount = 0,
  licenseColors,
  showLicenseToggle = true,
  legendMode: propLegendMode,
  onLegendModeChange,
}: MapLegendProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [internalLegendMode, setInternalLegendMode] = useState<LegendMode>('license');

  const legendMode = propLegendMode ?? internalLegendMode;

  const handleLegendModeChange = (mode: LegendMode) => {
    setInternalLegendMode(mode);
    onLegendModeChange?.(mode);
  };

  const licenseEntries: MapLegendEntry[] = [
    { label: 'Licensed', color: licenseColors.licensed, count: licensedCount },
    { label: 'Unlicensed', color: licenseColors.unlicensed, count: unlicensedCount },
  ];

  const displayEntries = legendMode === 'mineral' ? entries : licenseEntries;
  const title = legendMode === 'mineral' ? 'Mineral Distribution' : 'License Status';

  return (
    <div
      aria-label={title}
      role="region"
      style={{ position: 'absolute', top: 10, left: 10, zIndex: 1000, pointerEvents: 'auto' }}
    >
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
          overflow: 'hidden',
          minWidth: collapsed ? 0 : 160,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: collapsed ? '6px 8px' : '8px 14px 4px',
            gap: 8,
          }}
        >
          {!collapsed && (
            <p style={{ fontWeight: 700, fontSize: 12, color: '#374151', margin: 0 }}>{title}</p>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand legend' : 'Collapse legend'}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              minWidth: 44,
              minHeight: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#6b7280',
              marginLeft: collapsed ? 0 : 'auto',
            }}
          >
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                transform: collapsed ? 'rotate(-90deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s',
              }}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>

        {!collapsed && (
          <div style={{ padding: '0 14px 10px' }}>
            {showLicenseToggle && (
              <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
                <button
                  type="button"
                  onClick={() => handleLegendModeChange('mineral')}
                  style={{
                    flex: 1,
                    padding: '4px 8px',
                    fontSize: 11,
                    fontWeight: 600,
                    border: '1px solid #e5e7eb',
                    borderRadius: '4px',
                    backgroundColor: legendMode === 'mineral' ? '#f0fdf4' : '#ffffff',
                    color: legendMode === 'mineral' ? '#16a34a' : '#6b7280',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  Minerals
                </button>
                <button
                  type="button"
                  onClick={() => handleLegendModeChange('license')}
                  style={{
                    flex: 1,
                    padding: '4px 8px',
                    fontSize: 11,
                    fontWeight: 600,
                    border: '1px solid #e5e7eb',
                    borderRadius: '4px',
                    backgroundColor: legendMode === 'license' ? '#fef2f2' : '#ffffff',
                    color: legendMode === 'license' ? '#B65151' : '#6b7280',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  Licenses
                </button>
              </div>
            )}

            {displayEntries.map((entry) => (
              <div
                key={entry.label}
                style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: entry.color,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: 12, color: '#374151', flex: 1 }}>{entry.label}</span>
                <span style={{ fontSize: 12, color: '#6b7280' }}>{entry.count} sites</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
