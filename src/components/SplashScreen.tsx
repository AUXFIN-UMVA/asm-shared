/**
 * Splash screen displayed while an app initialises (IndexedDB, auth check).
 * Shown only when the PWA is launched from the home screen (standalone mode).
 *
 * Shared by asm-officer and asm-portal. Each app supplies its own name and icon.
 *
 * Validates: Requirement 13.3
 */

export interface SplashScreenProps {
  /** When true the splash is visible; when false it fades out. */
  visible: boolean;
  /** App name shown under the icon and used as the accessible label. */
  appName: string;
  /** Icon path served from the app's public folder. */
  iconSrc?: string;
}

export function SplashScreen({
  visible,
  appName,
  iconSrc = '/icons/icon-192.png',
}: SplashScreenProps) {
  return (
    <div
      role="status"
      aria-label={`Loading ${appName}`}
      aria-live="polite"
      className={`
        fixed inset-0 z-[10000] flex flex-col items-center justify-center
        bg-primary transition-opacity duration-500
        ${visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
      `}
    >
      {/* App icon */}
      <img
        src={iconSrc}
        alt={appName}
        width={96}
        height={96}
        className="rounded-2xl shadow-elevation-3 mb-6"
      />

      {/* App name */}
      <h1 className="text-white text-h4 font-semibold mb-2">{appName}</h1>
      <p className="text-white/70 text-b3">Mine Inspection Management</p>

      {/* Loading indicator */}
      <div className="mt-10 flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-white/60 animate-bounce"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
