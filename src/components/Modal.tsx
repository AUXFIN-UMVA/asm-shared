/**
 * Accessible modal dialog rendered into document.body.
 *
 * Structure, focus handling, ESC/backdrop close and scroll lock are shared.
 * Colours, z-index and layout are supplied per app through the class slots,
 * so each app keeps its own look.
 */

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type React from 'react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  /** Icon rendered inside the close button (for example a lucide X). */
  closeIcon: React.ReactNode;
  /** Extra classes for the dialog panel. */
  className?: string;
  overlayClassName?: string;
  panelClassName?: string;
  headerClassName?: string;
  titleClassName?: string;
  closeButtonClassName?: string;
  bodyClassName?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  closeIcon,
  className = '',
  overlayClassName = '',
  panelClassName = '',
  headerClassName = '',
  titleClassName = '',
  closeButtonClassName = '',
  bodyClassName = '',
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useRef(`modal-title-${Math.random().toString(36).slice(2)}`).current;

  // Close on ESC key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Focus the panel when opened
  useEffect(() => {
    if (isOpen && panelRef.current) {
      panelRef.current.focus();
    }
  }, [isOpen]);

  // Prevent body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className={`fixed inset-0 bg-black/50 flex items-center justify-center ${overlayClassName}`}
      onClick={(e) => {
        // Close when clicking the backdrop (not the panel)
        if (e.target === e.currentTarget) onClose();
      }}
      aria-hidden="false"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={`rounded-xl shadow-elevation-4 max-w-md w-full mx-4 outline-none ${panelClassName} ${className}`}
      >
        {title && (
          <div className={`flex items-center justify-between px-6 py-4 border-b border-silver ${headerClassName}`}>
            <h2 id={titleId} className={`text-h4-mobile md:text-h4 font-semibold ${titleClassName}`}>
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className={closeButtonClassName}
            >
              {closeIcon}
            </button>
          </div>
        )}

        <div className={`p-6 ${bodyClassName}`}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}
