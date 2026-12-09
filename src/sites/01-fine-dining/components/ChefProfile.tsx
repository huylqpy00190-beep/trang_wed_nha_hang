import React from 'react';
import { SmartImage } from '@assets/index';
import { CHEF_BIOGRAPHY } from '../data/fineDiningData';
import {
  LuxuryImageMask,
  LuxuryParallax,
  LuxuryTextReveal,
} from '../motion/LuxuryMotion';
import styles from './ChefProfile.module.css';

export const ChefProfile: React.FC = () => {
  return (
    <section id="bep-truong" className={styles.section} aria-labelledby="chef-heading">
      <div className={styles.container}>
        <div className={styles.portraitStage}>
          <LuxuryImageMask direction="up">
            <LuxuryParallax offsetPx={24}>
              <SmartImage
                src={CHEF_BIOGRAPHY.portrait}
                alt={CHEF_BIOGRAPHY.name}
                aspectRatio="4 / 5"
                fallbackLabel={CHEF_BIOGRAPHY.name}
                fallbackBg="#121216"
                fallbackAccent="#C9A96E"
              />
            </LuxuryParallax>
          </LuxuryImageMask>
          <div className={styles.sealBadge}>Chapitre III · Paris &amp; Kyoto</div>
        </div>

        <div className={styles.editorialCol}>
          <span className={styles.eyebrow}>{CHEF_BIOGRAPHY.eyebrow}</span>
          <h2 id="chef-heading" className={styles.nameHeading}>
            <LuxuryTextReveal>{CHEF_BIOGRAPHY.name}</LuxuryTextReveal>
          </h2>
          <div className={styles.honorific}>{CHEF_BIOGRAPHY.honorific}</div>

          <blockquote className={styles.quoteBlock}>{CHEF_BIOGRAPHY.quote}</blockquote>

          {CHEF_BIOGRAPHY.narrative.map((paragraph, idx) => (
            <p key={idx} className={styles.bodyCopy}>
              {paragraph}
            </p>
          ))}

          <div className={styles.timeline}>
            {CHEF_BIOGRAPHY.credentials.map((item) => (
              <div key={item.year} className={styles.timelineRow}>
                <span className={styles.timelineYear}>{item.year}</span>
                <span className={styles.timelineDesc}>{item.milestone}</span>
              </div>
            ))}
          </div>

          <div className={styles.signatureRow}>
            <svg
              viewBox="0 0 240 68"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.signatureSvg}
              aria-label="Chữ ký Bếp trưởng Laurent Vance"
            >
              <path
                d="M14 48C28 24 44 10 52 14C60 18 32 52 46 54C58 56 76 28 86 30C94 32 82 48 96 47C110 46 126 18 136 16C142 15 130 46 146 46C162 46 178 24 192 27C204 30 198 45 224 38"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M36 58C88 53 156 50 228 51"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </svg>
            <span className={styles.signatureCaption}>Chef Exécutif &amp; Fondateur</span>
          </div>
        </div>
      </div>
    </section>
  );
};
