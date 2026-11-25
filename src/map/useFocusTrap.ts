import { useEffect, useRef, type RefObject } from 'react';

/**
 * Traps Tab focus inside `containerRef` while `isActive` is true, closes it on
 * Escape (by clicking an element marked `data-close-fullscreen`), and restores
 * focus to the previously focused element when it deactivates.
 */
export function useFocusTrap(isActive: boolean, containerRef: RefObject<HTMLElement>) {
  const previouslyFocusedElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    previouslyFocusedElementRef.current = document.activeElement as HTMLElement;

    const focusableElements = containerRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    firstFocusable?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey && document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable?.focus();
      } else if (!e.shiftKey && document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable?.focus();
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const closeButton = containerRef.current?.querySelector('[data-close-fullscreen]');
        if (closeButton instanceof HTMLElement) {
          closeButton.click();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keydown', handleEscape);
      previouslyFocusedElementRef.current?.focus();
    };
  }, [isActive, containerRef]);
}
