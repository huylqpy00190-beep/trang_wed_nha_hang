import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

export type DrawerPlacement = 'left' | 'right' | 'bottom';

export interface HeadlessDrawerProps {
  open: boolean;
  onClose: () => void;
  ariaLabel: string;
  placement?: DrawerPlacement;
  children: React.ReactNode;
  backdropClassName?: string;
  sheetClassName?: string;
}

/**
 * Unstyled Slide-Over / Mobile Bottom-Sheet Primitive:
 * Allows each website to implement side cart drawers, full-screen curtains, or mobile bottom sheets
 * without duplicating keyboard/scroll-lock accessibility logic.
 */
export const HeadlessDrawer: React.FC<HeadlessDrawerProps> = ({
  open,
  onClose,
  ariaLabel,
  placement = 'right',
  children,
  backdropClassName,
  sheetClassName,
}) => {
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose, open]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="presentation"
      data-placement={placement}
      className={backdropClassName}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside role="dialog" aria-modal="true" aria-label={ariaLabel} className={sheetClassName}>
        {children}
      </aside>
    </div>,
    document.body
  );
};
