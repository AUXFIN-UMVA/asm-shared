/**
 * Compact sync status indicator: syncing, error, pending count, or all synced.
 *
 * Presentational only. Each app passes its own sync store values in, so this
 * component does not depend on a specific store implementation.
 */

export type SyncStatus = 'idle' | 'syncing' | 'error';

export interface SyncIndicatorProps {
  status: SyncStatus;
  pendingCount: number;
}

export function SyncIndicator({ status, pendingCount }: SyncIndicatorProps) {
  if (status === 'syncing') {
    return (
      <div
        className="inline-flex items-center gap-1.5"
        aria-label="Syncing in progress"
        aria-live="polite"
      >
        <span
          className="w-2 h-2 rounded-full bg-warning-d animate-pulse shrink-0"
          aria-hidden="true"
        />
        <span className="text-xs text-warning-d font-normal">Syncing…</span>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div
        className="inline-flex items-center gap-1.5"
        aria-label="Sync error"
        aria-live="polite"
      >
        <span
          className="w-2 h-2 rounded-full bg-danger-m shrink-0"
          aria-hidden="true"
        />
        <span className="text-xs text-danger-m font-normal">Sync error</span>
      </div>
    );
  }

  if (pendingCount > 0) {
    return (
      <div
        className="inline-flex items-center gap-1.5"
        aria-label={`${pendingCount} item${pendingCount === 1 ? '' : 's'} pending sync`}
        aria-live="polite"
      >
        <span
          className="w-2 h-2 rounded-full bg-warning-d shrink-0"
          aria-hidden="true"
        />
        <span className="text-xs text-warning-d font-normal">{pendingCount}</span>
      </div>
    );
  }

  // Idle, nothing pending
  return (
    <div className="inline-flex items-center gap-1.5" aria-label="All synced">
      <span className="w-2 h-2 rounded-full bg-success-m shrink-0" aria-hidden="true" />
    </div>
  );
}
