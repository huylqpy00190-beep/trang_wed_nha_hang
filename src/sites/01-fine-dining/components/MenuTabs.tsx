import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles, Wine } from 'lucide-react';
import { formatEur } from '@core/index';
import { cls } from '@primitives/cls';
import { FINE_DINING_MENU_CHAPTERS, FineMenuTabCategory } from '../data/fineDiningData';
import { LUXURY_EASE } from '../motion/LuxuryMotion';
import styles from './MenuTabs.module.css';

export interface MenuTabsProps {
  onReserveTastingMenu: (menuLabel: string) => void;
}

export const MenuTabs: React.FC<MenuTabsProps> = ({ onReserveTastingMenu }) => {
  const [activeId, setActiveId] = useState<FineMenuTabCategory['id']>('degustation');
  const [showPairings, setShowPairings] = useState<boolean>(true);

  const activeChapter =
    FINE_DINING_MENU_CHAPTERS.find((c) => c.id === activeId) ?? FINE_DINING_MENU_CHAPTERS[0];

  return (
    <div className={styles.wrapper}>
      <div className={styles.controlsRow}>
        <div role="tablist" aria-label="Các chương thực đơn Fine Dining" className={styles.tabList}>
          {FINE_DINING_MENU_CHAPTERS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={cls(styles.tabBtn, isActive && styles.tabBtnActive)}
              >
                <span className={styles.tabRoman}>{tab.roman}</span>
                <span>{tab.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="lux-menu-tab-bar"
                    className={styles.activeIndicator}
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={showPairings}
          onClick={() => setShowPairings((prev) => !prev)}
          className={cls(
            styles.pairingToggle,
            showPairings && styles.pairingToggleActive
          )}
        >
          <Wine size={14} />
          <span>{showPairings ? 'Đang bật gợi ý Vang' : 'Bật gợi ý Vang'}</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeChapter.id}
          role="tabpanel"
          className={styles.menuFolio}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease: LUXURY_EASE }}
        >
          <div className={styles.chapterIntro}>
            <h3 className={styles.chapterFrench}>{activeChapter.frenchLabel}</h3>
            <p className={styles.chapterNote}>{activeChapter.editorialNote}</p>
          </div>

          {activeChapter.tastingSetSummary && (
            <div className={styles.tastingSummaryBanner}>
              <div>
                <h4 className={styles.tastingTitle}>
                  {activeChapter.tastingSetSummary.title}
                </h4>
                <div className={styles.tastingMeta}>
                  <strong>{activeChapter.tastingSetSummary.pricePerGuestEur}</strong> ·{' '}
                  {activeChapter.tastingSetSummary.winePairingAddOnEur}
                </div>
                <div className={styles.tastingDuration}>
                  {activeChapter.tastingSetSummary.durationNote}
                </div>
              </div>
              <button
                type="button"
                className={styles.tastingReserveBtn}
                onClick={() => onReserveTastingMenu(activeChapter.frenchLabel)}
              >
                Đặt Bàn Thực Đơn Này
              </button>
            </div>
          )}

          <div className={styles.courseList}>
            {activeChapter.items.map((item) => (
              <div key={item.id} className={styles.courseRow}>
                <div className={styles.courseTopLine}>
                  {item.courseCode && (
                    <span className={styles.courseCode}>{item.courseCode}</span>
                  )}
                  <h4 className={styles.courseName}>
                    {item.title}{' '}
                    {item.isChefHighlight && (
                      <Sparkles
                        size={13}
                        style={{
                          display: 'inline',
                          color: 'var(--site-primary)',
                          marginLeft: 4,
                        }}
                        aria-label="Tuyệt tác Bếp trưởng"
                      />
                    )}
                  </h4>
                  <span className={styles.dottedLeader} aria-hidden="true" />
                  <span className={styles.coursePrice}>
                    {formatEur(item.priceVndBase)}
                  </span>
                </div>

                <div className={styles.courseSubLine}>
                  <span className={styles.frenchSub}>{item.frenchSubtitle}</span>
                  <span className={styles.provenanceTag}>{item.provenance}</span>
                </div>

                <p className={styles.courseDesc}>{item.description}</p>

                {showPairings && item.pairingWine && (
                  <div className={styles.winePairingLine}>
                    <Wine size={13} />
                    <span>
                      Sommelier Pairing: <em>{item.pairingWine}</em>
                      {item.pairingGlassBase
                        ? ` (+ ${formatEur(item.pairingGlassBase)} / ly)`
                        : ''}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
