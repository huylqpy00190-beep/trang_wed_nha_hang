import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import BlurText, { type BlurTextProps } from './BlurText/BlurText';
import BorderGlow from './BorderGlow/BorderGlow';
import ClickSpark from './ClickSpark/ClickSpark';
import CountUp from './CountUp/CountUp';
import GlareHover from './GlareHover/GlareHover';
import Magnet from './Magnet/Magnet';
import ShinyText from './ShinyText/ShinyText';
import SpotlightCard from './SpotlightCard/SpotlightCard';
import StarBorder from './StarBorder/StarBorder';

export {
  BlurText,
  BorderGlow,
  ClickSpark,
  CountUp,
  GlareHover,
  Magnet,
  ShinyText,
  SpotlightCard,
  StarBorder,
};

export type { BlurTextProps };

/**
 * Đa ngôn ngữ (DE / EN / VI) cho BlurText chính thức từ React Bits:
 * Tự động dịch chuỗi trước khi tách từ để đảm bảo đổi ngôn ngữ tức thì.
 */
export const LocalizedBlurText: React.FC<Omit<BlurTextProps, 'text'> & { text: string }> = ({
  text,
  delay = 45,
  blur = 5,
  distance = 10,
  stepDuration = 0.28,
  animateBy = 'words',
  direction = 'bottom',
  ...rest
}) => {
  const { lang, t } = useI18n();
  const translated = t(text);
  return (
    <BlurText
      key={`${lang}:${translated}`}
      text={translated}
      delay={delay}
      blur={blur}
      distance={distance}
      stepDuration={stepDuration}
      animateBy={animateBy}
      direction={direction}
      {...rest}
    />
  );
};

/**
 * Kính lúp soi chi tiết món ăn (chỉ dùng cho trang Chi tiết món /menu/:slug).
 */
export const DishZoomLens: React.FC<{
  src: string;
  alt: string;
  zoom?: number;
  className?: string;
  imgClassName?: string;
  onError?: React.ReactEventHandler<HTMLImageElement>;
}> = ({ src, alt, zoom = 1.9, className = '', imgClassName = '', onError }) => {
  const [lens, setLens] = useState<{ active: boolean; xPct: number; yPct: number; px: number; py: number }>({
    active: false,
    xPct: 50,
    yPct: 50,
    px: 0,
    py: 0,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const xPct = Math.max(0, Math.min(100, (px / Math.max(1, rect.width)) * 100));
    const yPct = Math.max(0, Math.min(100, (py / Math.max(1, rect.height)) * 100));
    setLens({ active: true, xPct, yPct, px, py });
  };

  return (
    <div
      className={className}
      style={{ position: 'relative', overflow: 'hidden', cursor: 'zoom-in' }}
      onPointerMove={handleMove}
      onPointerLeave={() => setLens((prev) => ({ ...prev, active: false }))}
    >
      <img src={src} alt={alt} className={imgClassName} onError={onError} />
      {lens.active && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: lens.px,
            top: lens.py,
            width: 148,
            height: 148,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            border: '2px solid rgba(255, 248, 235, 0.92)',
            boxShadow: '0 14px 32px rgba(24, 15, 10, 0.34)',
            backgroundImage: `url(${src})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${zoom * 100}%`,
            backgroundPosition: `${lens.xPct}% ${lens.yPct}%`,
            pointerEvents: 'none',
            zIndex: 4,
          }}
        />
      )}
    </div>
  );
};
