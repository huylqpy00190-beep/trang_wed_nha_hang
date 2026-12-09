import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

export interface HeadlessModalProps {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  children: React.ReactNode;
  backdropClassName?: string;
  panelClassName?: string;
}

/**
 * Unstyled WAI-ARIA Dialog Primitive:
 * Handles Escape key, scroll-lock, portal mounting, and backdrop dismissal
 * while allowing each of the 10 websites to supply 100% custom CSS Modules.
 */
export const HeadlessModal: React.FC<HeadlessModalProps> = ({
  open,
  onClose,
  ariaLabel,
  children,
  backdropClassName,
  panelClassName,
}) => {
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, open]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="presentation"
      className={backdropClassName}
      style={
        backdropClassName
          ? undefined
          : {
              position: 'fixed',
              inset: 0,
              zIndex: 'var(--z-modal, 600)' as unknown as number,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(0, 0, 0, 0.6)',
            }
      }
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div role="dialog" aria-modal="true" aria-label={ariaLabel} className={panelClassName}>
        {children}
      </div>
    </div>,
    document.body
  );
};
