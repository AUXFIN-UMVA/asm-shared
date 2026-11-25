export interface MapPlaceholderProps {
  height?: string | number;
  /** Accessible label for the loading region. */
  ariaLabel?: string;
  /** Visible text under the spinner. */
  label?: string;
}

/**
 * Shown instead of the real map until after the first paint.
 * This prevents a Leaflet tile from becoming the LCP element.
 */
export function MapPlaceholder({
  height = '100%',
  ariaLabel = 'Map loading',
  label = 'Loading map…',
}: MapPlaceholderProps) {
  return (
    <div
      aria-label={ariaLabel}
      style={{
        width: '100%',
        height,
        background: 'linear-gradient(135deg, #e8f4e8 0%, #d1ecd1 50%, #e8f4e8 100%)',
        borderRadius: 8,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#01A944" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div
        style={{
          width: 28,
          height: 28,
          border: '3px solid rgba(1,169,68,0.25)',
          borderTopColor: '#01A944',
          borderRadius: '50%',
          animation: 'map-spin 0.9s linear infinite',
          position: 'relative',
          zIndex: 1,
        }}
      />
      <p style={{ fontSize: 12, color: '#4a7c59', fontWeight: 500, position: 'relative', zIndex: 1 }}>
        {label}
      </p>
      <style>{`@keyframes map-spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  );
}
