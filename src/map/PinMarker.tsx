import { useMemo } from 'react';
import L from 'leaflet';
import { Marker, Popup, useMap } from 'react-leaflet';
import type { MapMine } from './types';

export interface PinMarkerProps {
  mine: MapMine;
  color: string;
  interactionsEnabled: boolean;
}

function createPinIcon(color: string) {
  return L.divIcon({
    className: 'custom-pin',
    html: `
      <svg
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="${color}"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        <circle cx="12" cy="9" r="3" fill="white"/>
      </svg>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
}

/** Map pin with a popup. Mines without coordinates are not drawn. */
export function PinMarker({ mine, color, interactionsEnabled }: PinMarkerProps) {
  const map = useMap();
  const icon = useMemo(() => createPinIcon(color), [color]);

  if (mine.latitude == null || mine.longitude == null) return null;

  const position: [number, number] = [mine.latitude, mine.longitude];
  const ariaLabel = [mine.name, mine.mineralText, mine.statusText].filter(Boolean).join(', ');

  return (
    <Marker
      position={position}
      icon={icon}
      aria-label={ariaLabel}
      eventHandlers={{
        dblclick: () => {
          map.setView(position, Math.min(map.getZoom() + 2, 16), { animate: true });
        },
      }}
    >
      {interactionsEnabled && (
        <Popup>
          <div
            style={{ minWidth: 180, fontFamily: 'inherit' }}
            role="region"
            aria-label={`Details for ${mine.name}`}
          >
            <div className="p-2 flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <h3 className="text-[14px] font-bold text-black truncate">{mine.name}</h3>
                <span className="text-xs text-b3 whitespace-nowrap">{mine.mineralText}</span>
              </div>
              {mine.subtitle && (
                <p style={{ fontSize: 12, color: '#6b7280' }}>{mine.subtitle}</p>
              )}
              <hr className="my-2 border-gray-200" />
              <div className="space-y-1">
                {mine.detailRows.map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span style={{ color: '#6b7280' }} className="font-medium">
                      {label}:
                    </span>
                    <span style={{ fontWeight: 500 }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Popup>
      )}
    </Marker>
  );
}
