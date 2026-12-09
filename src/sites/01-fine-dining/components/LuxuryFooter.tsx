import React from 'react';
import { ArrowUp } from 'lucide-react';
import { resolveSitePublicAsset } from '@assets/index';
import { useCurrentSite } from '@core/index';
import { smoothScrollToAnchor } from '../motion/LuxuryMotion';
import { LUXURY_NAV_CHAPTERS } from './ElegantNavbar';
import styles from './LuxuryFooter.module.css';

export const LuxuryFooter: React.FC = () => {
  const { manifest } = useCurrentSite();

  return (
    <footer id="lien-he" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.crestCenter}>
          <img
            src={resolveSitePublicAsset(manifest.slug, 'emblem.svg')}
            alt=""
            aria-hidden="true"
            className={styles.crestImg}
          />
          <div className={styles.wordmark}>{manifest.brandName}</div>
          <div className={styles.motto}>
            « L&apos;Art de la Table, le Silence et la Lumière »
          </div>
        </div>

        <div className={styles.columns}>
          <div>
            <h3 className={styles.colHeading}>L&apos;Adresse &amp; Valet Privé</h3>
            <p className={styles.colCopy}>
              {manifest.address}
              <br />
              Thang máy riêng tốc độ cao tại Sảnh Nam · Dịch vụ đỗ xe Valet miễn phí dành cho thực
              khách đặt bàn trước.
            </p>
          </div>

          <div>
            <h3 className={styles.colHeading}>Heures de Réception</h3>
            <p className={styles.colCopy}>
              {manifest.openingHours}
              <br />
              Lượt đón bàn cuối cho Menu Dégustation: 20:45
              <br />
              Thứ Hai: Nghỉ định kỳ bảo dưỡng hầm vang
            </p>
          </div>

          <div>
            <h3 className={styles.colHeading}>Protocole &amp; Concierge</h3>
            <p className={styles.colCopy}>
              Dress Code: Smart Elegant / Áo khoác lịch sự
              <br />
              Đường dây Sommelier: {manifest.hotline}
              <br />
              concierge@leclipse-nocturne.vn
            </p>
          </div>

          <div>
            <h3 className={styles.colHeading}>Mục Lục Chương</h3>
            <div className={styles.chapterLinks}>
              {LUXURY_NAV_CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  className={styles.chapterBtn}
                  onClick={() => smoothScrollToAnchor(ch.id, 82)}
                >
                  {ch.roman} · {ch.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottomLine}>
          <span>
            © {new Date().getFullYear()} {manifest.brandName} · Haute Gastronomie Française.
          </span>
          <button
            type="button"
            className={styles.topBtn}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span>Về Đỉnh Trang</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};
