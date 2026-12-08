import React from 'react';
import { Globe } from 'lucide-react';
import { AppLanguage, useI18n } from '../../i18n/I18nContext';
import styles from './LanguageSwitcher.module.css';

interface LanguageSwitcherProps {
  variant?: 'dark' | 'light' | 'cream';
  compact?: boolean;
  hideFlagOnMobile?: boolean;
  showGlobe?: boolean;
  className?: string;
}

const LANG_OPTIONS: Array<{
  code: AppLanguage;
  short: string;
  flag: string;
  label: string;
}> = [
  { code: 'de', short: 'DE', flag: '🇩🇪', label: 'Deutsch (EUR €)' },
  { code: 'en', short: 'EN', flag: '🇬🇧', label: 'English (EUR €)' },
  { code: 'vi', short: 'VI', flag: '🇻🇳', label: 'Tiếng Việt (EUR €)' },
];

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'dark',
  compact = false,
  hideFlagOnMobile = false,
  showGlobe = false,
  className = '',
}) => {
  const { lang, setLang } = useI18n();

  return (
    <div
      className={`${styles.switcher} ${styles[variant]} ${compact ? styles.compact : ''} ${
        hideFlagOnMobile ? styles.hideFlagMobile : ''
      } ${className}`}
      role="group"
      aria-label="Language switcher / Sprachauswahl / Chọn ngôn ngữ"
      data-no-i18n="true"
      onPointerDown={(e) => e.stopPropagation()}
    >
      {showGlobe && (
        <Globe
          size={compact ? 12 : 13}
          style={{
            marginLeft: compact ? 4 : 6,
            marginRight: 2,
            opacity: 0.78,
            flexShrink: 0,
          }}
          aria-hidden="true"
        />
      )}
      {LANG_OPTIONS.map((opt) => {
        const isActive = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            className={`${styles.langBtn} ${isActive ? styles.active : ''}`}
            onClick={() => setLang(opt.code)}
            aria-pressed={isActive}
            title={opt.label}
          >
            <span className={styles.flag} aria-hidden="true">
              {opt.flag}
            </span>
            <span>{opt.short}</span>
          </button>
        );
      })}
    </div>
  );
};
