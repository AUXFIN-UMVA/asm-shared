/**
 * Subscribes to browser connectivity changes.
 *
 * Calls `onChange` once with the current `navigator.onLine` value, then again
 * on every `online` / `offline` window event. Returns a cleanup function that
 * removes the listeners.
 *
 * Framework-agnostic: each app wires `onChange` to its own store.
 */
export function subscribeToOnlineStatus(onChange: (online: boolean) => void): () => void {
  onChange(typeof navigator !== 'undefined' ? (navigator.onLine ?? true) : true);

  const handleOnline = () => onChange(true);
  const handleOffline = () => onChange(false);

  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);

  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}
