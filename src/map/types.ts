import type { ReactNode } from 'react';

/**
 * A mine as the shared map needs it. Each app adapts its own mine type into this
 * shape, so the map never depends on app data models.
 */
export interface MapMine {
  id: string;
  name: string;
  /** Null or undefined means the mine has no location and no pin is drawn. */
  latitude: number | null | undefined;
  longitude: number | null | undefined;
  /** Key into the palette (for example 'copper'). Drives pin colour in mineral mode. */
  mineralType: string;
  /** Drives pin colour and counts in licence mode. */
  licensed: boolean;
  /** Ministry licence category, when known. */
  licenceCategory?: LicenceCategory;
  /** Display text for the mineral, shown in the popup and the accessible label. */
  mineralText: string;
  /** Optional status text added to the accessible label. */
  statusText?: string;
  /** Optional secondary line in the popup, usually the location. */
  subtitle?: string;
  /** Rows shown in the popup below the header. */
  detailRows: { label: string; value: ReactNode }[];
}

/** Colours and labels supplied by each app, so the shared map keeps its look. */
export interface MapPalette {
  mineralColors: Record<string, string>;
  mineralLabels: Record<string, string>;
  mineralOrder: readonly string[];
  licenseColors: { licensed: string; unlicensed: string };
}

export type LegendMode = 'mineral' | 'license';

export type LicenceCategory = 'small_scale' | 'artisanal' | 'exploration';
