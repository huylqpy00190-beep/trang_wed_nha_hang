import React from 'react';
import { ArrowUpRight, Wine } from 'lucide-react';
import { SmartImage } from '@assets/index';
import { cls } from '@primitives/cls';
import type { SignatureCreation } from '../data/fineDiningData';
import { LuxuryImageMask } from '../motion/LuxuryMotion';
import styles from './SignatureDishCard.module.css';

export interface SignatureDishCardProps {
  dish: SignatureCreation;
  reversed?: boolean;
  onReserveDish: (dishTitle: string) => void;
}

export const SignatureDishCard: React.FC<SignatureDishCardProps> = ({
  dish,
  reversed = false,
  onReserveDish,
}) => {
  return (
    <article className={cls(styles.card, reversed && styles.cardReversed)}>
      <div className={styles.mediaCol}>
        <LuxuryImageMask direction="up" className={styles.mediaFrame}>
          <SmartImage
            src={dish.image}
            alt={dish.vietnameseTitle}
            aspectRatio={dish.aspect === 'portrait' ? '4 / 4.6' : '16 / 11'}
            className={styles.dishPhoto}
            fallbackLabel={dish.romanAct}
            fallbackBg="#121216"
            fallbackAccent="#C9A96E"
          />
        </LuxuryImageMask>
      </div>

      <div className={styles.contentCol}>
        <div className={styles.metaHeader}>
          <span className={styles.romanAct}>{dish.romanAct}</span>
          <span className={styles.provenance}>{dish.provenance}</span>
        </div>

        <p className={styles.frenchTitle}>{dish.frenchTitle}</p>
        <h3 className={styles.vnTitle}>{dish.vietnameseTitle}</h3>
        <p className={styles.description}>{dish.description}</p>

        <div className={styles.sommelierBox}>
          <div className={styles.pairingHeader}>
            <Wine size={14} />
            <span>Accord Mets &amp; Vins · Sommelier Pairing</span>
          </div>
          <div className={styles.pairingWine}>{dish.pairingLabel}</div>
          <p className={styles.pairingNote}>{dish.sommelierNote}</p>
        </div>

        <div className={styles.footerRow}>
          <div>
            <span className={styles.priceTag}>{dish.coursePriceEur}</span>
            <span className={styles.priceHint}>(À la Carte / Nằm trong Dégustation)</span>
          </div>

          <button
            type="button"
            className={styles.reserveCreationBtn}
            onClick={() => onReserveDish(dish.frenchTitle)}
          >
            <span>Đặt Bàn Thưởng Thức</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
};
