import React, { useCallback, useState } from 'react';
import { ElegantNavbar } from '../components/ElegantNavbar';
import { LuxuryFooter } from '../components/LuxuryFooter';
import { ReservationModal } from '../components/ReservationModal';

export interface LuxuryModalController {
  openReservation: (presetNote?: string) => void;
}

export interface LuxuryLayoutProps {
  children: (controller: LuxuryModalController) => React.ReactNode;
}

export const LuxuryLayout: React.FC<LuxuryLayoutProps> = ({ children }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [presetNote, setPresetNote] = useState<string | undefined>(undefined);

  const openReservation = useCallback((note?: string) => {
    setPresetNote(note);
    setModalOpen(true);
  }, []);

  return (
    <>
      <a href="#lux-main-content" className="skip-to-content">
        Chuyển tới nội dung chính
      </a>
      <ElegantNavbar onOpenReservationModal={() => openReservation()} />
      <main id="lux-main-content">{children({ openReservation })}</main>
      <LuxuryFooter />
      <ReservationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        presetRequestNote={presetNote}
      />
    </>
  );
};
