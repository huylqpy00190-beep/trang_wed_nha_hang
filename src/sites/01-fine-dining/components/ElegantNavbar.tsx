import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { resolveSitePublicAsset } from '@assets/index';
import { useCurrentSite } from '@core/index';
import { cls } from '@primitives/cls';
import { LUXURY_EASE, smoothScrollToAnchor } from '../motion/LuxuryMotion';
import styles from './ElegantNavbar.module.css';

export interface NavChapterLink {
  id: string;
  roman: string;
  label: string;
  frenchHint: string;
}

export const LUXURY_NAV_CHAPTERS: readonly NavChapterLink[] = [
  { id: 'gioi-thieu', roman: 'I', label: 'Triết Lý', frenchHint: "L'Art de la Table" },
  { id: 'tuyet-tac', roman: 'II', label: 'Tuyệt Tác', frenchHint: 'Créations Signatures' },
  { id: 'bep-truong', roman: 'III', label: 'Bếp Trưởng', frenchHint: 'Le Chef Exécutif' },
  { id: 'thuc-don', roman: 'IV', label: 'Thực Đơn', frenchHint: 'Menu Dégustation' },
  { id: 'khong-gian', roman: 'V', label: 'Không Gian', frenchHint: "L'Atmosphère" },
  { id: 'dat-ban', roman: 'VI', label: 'Đặt Bàn', frenchHint: 'Réservation Privée' },
] as const;

export interface ElegantNavbarProps {
  onOpenReservationModal: () => void;
}

export const ElegantNavbar: React.FC<ElegantNavbarProps> = ({ onOpenReservationModal }) => {
  const { manifest } = useCurrentSite();
  const [scrolled, setScrolled] = useState(false);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);

      const midpoint = window.scrollY + 220;
      let current = '';
      for (const ch of LUXURY_NAV_CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= midpoint) {
          current = ch.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!curtainOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCurtainOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [curtainOpen]);

  const handleNavigateSection = (sectionId: string) => {
    const wasCurtainOpen = curtainOpen;
    setCurtainOpen(false);
    window.setTimeout(
      () => {
        smoothScrollToAnchor(sectionId, 82);
      },
      wasCurtainOpen ? 160 : 0
    );
  };

  const scrollToTop = () => {
    setCurtainOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className={cls(styles.header, scrolled && styles.headerScrolled)}>
        <div className={styles.inner}>
          <button
            type="button"
            className={styles.brandBtn}
            onClick={scrollToTop}
            aria-label={`${manifest.brandName} — Cuộn lên đầu trang`}
          >
            <img
              src={resolveSitePublicAsset(manifest.slug, 'emblem.svg')}
              alt=""
              aria-hidden="true"
              className={styles.crest}
            />
            <span className={styles.brandTextWrap}>
              <span className={styles.brandName}>{manifest.brandName}</span>
              <span className={styles.brandSub}>Haute Gastronomie</span>
            </span>
          </button>

          <nav className={styles.desktopNav} aria-label="Điều hướng chương ẩm thực">
            {LUXURY_NAV_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleNavigateSection(ch.id)}
                className={cls(
                  styles.navLink,
                  activeSection === ch.id && styles.navLinkActive
                )}
              >
                <span className={styles.navRoman}>{ch.roman}</span>
                {ch.label}
              </button>
            ))}
          </nav>

          <div className={styles.rightActions}>
            <button
              type="button"
              className={styles.reserveBtn}
              onClick={onOpenReservationModal}
            >
              Đặt Bàn Riêng
            </button>

            <button
              type="button"
              className={styles.curtainTrigger}
              onClick={() => setCurtainOpen(true)}
              aria-expanded={curtainOpen}
              aria-label="Mở thực mục rèm nhung toàn màn hình"
            >
              <span>Mục Lục</span>
              <span className={styles.hamburgerLines} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {curtainOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Thực mục điều hướng L'Éclipse Nocturne"
                className={styles.curtainBackdrop}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
              >
                <div className={styles.curtainTop}>
                  <span className={styles.brandName}>{manifest.brandName}</span>
                  <button
                    type="button"
                    className={styles.closeBtn}
                    onClick={() => setCurtainOpen(false)}
                  >
                    <span>Đóng</span>
                    <X size={15} />
                  </button>
                </div>

                <div className={styles.curtainGrid}>
                  <div className={styles.curtainList}>
                    {LUXURY_NAV_CHAPTERS.map((ch, index) => (
                      <motion.button
                        key={ch.id}
                        type="button"
                        className={styles.curtainItemBtn}
                        onClick={() => handleNavigateSection(ch.id)}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.08 + index * 0.05,
                          ease: LUXURY_EASE,
                        }}
                      >
                        <span className={styles.curtainRoman}>{ch.roman}</span>
                        <span>
                          {ch.label}{' '}
                          <em style={{ opacity: 0.6, fontSize: '0.72em' }}>— {ch.frenchHint}</em>
                        </span>
                      </motion.button>
                    ))}
                  </div>

                  <motion.aside
                    className={styles.curtainAside}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25, ease: LUXURY_EASE }}
                  >
                    <h3 className={styles.asideHeading}>Private Concierge &amp; Salon</h3>
                    <p className={styles.asideCopy}>{manifest.address}</p>
                    <p className={styles.asideCopy}>
                      <strong>Giờ đón khách:</strong> {manifest.openingHours}
                      <br />
                      <strong>Trang phục (Dress Code):</strong> Smart Elegant
                      <br />
                      <strong>Đường dây Sommelier:</strong> {manifest.hotline}
                    </p>
                    <button
                      type="button"
                      className={styles.curtainCta}
                      onClick={() => {
                        setCurtainOpen(false);
                        onOpenReservationModal();
                      }}
                    >
                      Đặt Bàn Tối Nay
                    </button>
                  </motion.aside>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
