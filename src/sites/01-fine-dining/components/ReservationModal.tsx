import React from 'react';
import { X } from 'lucide-react';
import { HeadlessModal } from '@primitives/HeadlessModal';
import { ReservationFormPanel } from './ReservationFormPanel';
import styles from './ReservationModal.module.css';

export interface ReservationModalProps {
  open: boolean;
  onClose: () => void;
  presetRequestNote?: string;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  open,
  onClose,
  presetRequestNote,
}) => {
  return (
    <HeadlessModal
      open={open}
      onClose={onClose}
      ariaLabel="Đặt bàn riêng tại L'Éclipse Nocturne"
      backdropClassName={styles.backdrop}
      panelClassName={styles.dialogPanel}
    >
      <div className={styles.modalHeader}>
        <div>
          <span className={styles.eyebrow}>CONCIERGE PRIVÉ · L&apos;ÉCLIPSE NOCTURNE</span>
          <h2 className={styles.title}>Giữ Bàn Tiệc Ánh Nến &amp; Phòng Vang</h2>
        </div>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Đóng hộp thoại đặt bàn"
        >
          <X size={18} />
        </button>
      </div>

      <ReservationFormPanel presetRequestNote={presetRequestNote} />
    </HeadlessModal>
  );
};
