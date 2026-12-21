/**
 * Interactive Leaflet map of mine sites with a legend and pins.
 *
 * Shared by asm-dashboard and asm-officer. Callers decide which mines to draw
 * (`visibleMines`) and which mines feed the legend counts (`mines`), and pass
 * their own palette.
 */
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import { MapLegend, type MapLegendEntry } from './MapLegend';
import { PinMarker } from './PinMarker';
import type { LegendMode, MapMine, MapPalette } from './types';

const ZAMBIA_CENTER: [number, number] = [-13.1, 27.8];
const ZAMBIA_ZOOM = 6;

function FitBounds({ mines }: { mines: MapMine[] }) {
  const map = useMap();
  useEffect(() => {
    const located = mines.filter((m) => m.latitude != null && m.longitude != null);
    if (located.length === 0) return;
    const lats = located.map((m) => m.latitude as number);
    const lngs = located.map((m) => m.longitude as number);
    map.fitBounds(
      [
        [Math.min(...lats) - 0.5, Math.min(...lngs) - 0.5],
        [Math.max(...lats) + 0.5, Math.max(...lngs) + 0.5],
      ],
      { padding: [20, 20] },
    );
  }, [mines, map]);
  return null;
}

function ZoomBottomLeft() {
  const map = useMap();
  useEffect(() => {
    const ctrl = L.control.zoom({ position: 'bottomleft' });
    ctrl.addTo(map);
    return () => {
      ctrl.remove();
    };
  }, [map]);
  return null;
}

function InvalidateSize() {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize();
    const container = map.getContainer();
    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [map]);
  return null;
}

function InteractionController({ enabled }: { enabled: boolean }) {
  const map = useMap();
  useEffect(() => {
    const handlers = [map.dragging, map.touchZoom, map.doubleClickZoom, map.boxZoom, map.keyboard];
    handlers.forEach((h) => (enabled ? h.enable() : h.disable()));
  }, [enabled, map]);
  return null;
}

export interface MineSiteMapProps {
  /** All mines. Used for legend counts. */
  mines: MapMine[];
  /** Mines to draw as pins. Usually `mines` after the caller's filters. */
  visibleMines: MapMine[];
  palette: MapPalette;
  /** 'all' or a key of `palette.mineralColors`. Limits the legend entries. */
  mineralFilter?: string;
  interactionsEnabled?: boolean;
  /** Fit the view to the visible pins on change. Default true. */
  fitToMines?: boolean;
  /** Replaces the built-in licence/mineral legend when given. */
  legend?: ReactNode;
  /** Pin colour for a mine. Overrides the licence/mineral colouring when given. */
  pinColor?: (mine: MapMine) => string;
}

export function MineSiteMap({
  mines,
  visibleMines,
  palette,
  mineralFilter = 'all',
  interactionsEnabled = true,
  fitToMines = true,
  legend,
  pinColor,
}: MineSiteMapProps) {
  const [legendMode, setLegendMode] = useState<LegendMode>('license');

  const legendEntries = useMemo((): MapLegendEntry[] => {
    const typesToShow = mineralFilter === 'all' ? palette.mineralOrder : [mineralFilter];

    return typesToShow
      .map((type) => ({
        mineralType: type,
        label: palette.mineralLabels[type] ?? type,
        color: palette.mineralColors[type] ?? '#6b7280',
        count: mines.filter((m) => m.mineralType === type).length,
      }))
      .filter((entry) => mineralFilter !== 'all' || entry.count > 0);
  }, [mines, mineralFilter, palette]);

  const licensedCount = useMemo(() => mines.filter((m) => m.licensed).length, [mines]);
  const unlicensedCount = mines.length - licensedCount;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {legend ?? (
        <MapLegend
          entries={legendEntries}
          licensedCount={licensedCount}
          unlicensedCount={unlicensedCount}
          licenseColors={palette.licenseColors}
          legendMode={legendMode}
          onLegendModeChange={setLegendMode}
          showLicenseToggle={false}
        />
      )}
      <MapContainer
        center={ZAMBIA_CENTER}
        zoom={ZAMBIA_ZOOM}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          borderRadius: '8px',
          pointerEvents: interactionsEnabled ? undefined : 'none',
        }}
        scrollWheelZoom={true}
        zoomControl={false}
        attributionControl={true}
        dragging={interactionsEnabled}
        touchZoom={interactionsEnabled}
        doubleClickZoom={false}
        boxZoom={interactionsEnabled}
        keyboard={interactionsEnabled}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />

        <ZoomBottomLeft />
        {fitToMines && <FitBounds mines={visibleMines} />}
        <InteractionController enabled={interactionsEnabled} />
        <InvalidateSize />

        {visibleMines.map((mine) => {
          const color = pinColor
            ? pinColor(mine)
            : legendMode === 'license'
              ? mine.licensed
                ? palette.licenseColors.licensed
                : palette.licenseColors.unlicensed
              : (palette.mineralColors[mine.mineralType] ?? '#6b7280');

          return (
            <PinMarker
              key={mine.id}
              mine={mine}
              color={color}
              interactionsEnabled={interactionsEnabled}
            />
          );
        })}
      </MapContainer>
    </div>
  );
}
