import React, { useMemo, useState } from 'react';
import {
  buildResponsiveImageUrl,
  buildResponsiveSrcSet,
  createBrandPlaceholderSvg,
} from './assetResolver';
import styles from './SmartImage.module.css';

export interface SmartImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  aspectRatio?: string;
  priority?: boolean;
  fallbackLabel?: string;
  fallbackBg?: string;
  fallbackAccent?: string;
  wrapperClassName?: string;
}

/**
 * Shared Zero-CLS Responsive Image Primitive:
 * Handles aspect-ratio reservation, responsive srcSet, priority loading, and brand-tinted SVG fallback.
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  aspectRatio = '16 / 10',
  priority = false,
  fallbackLabel = 'CULINARY VISUAL',
  fallbackBg = '#12141a',
  fallbackAccent = '#c9a96e',
  wrapperClassName = '',
  className = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  style,
  ...rest
}) => {
  const [errored, setErrored] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const fallbackUri = useMemo(
    () => createBrandPlaceholderSvg(fallbackLabel, fallbackBg, fallbackAccent),
    [fallbackAccent, fallbackBg, fallbackLabel]
  );

  const resolvedSrc = errored || !src ? fallbackUri : buildResponsiveImageUrl(src, 1080);
  const resolvedSrcSet = errored || !src ? undefined : buildResponsiveSrcSet(src);

  return (
    <div
      className={`${styles.wrapper} ${wrapperClassName}`.trim()}
      style={{ aspectRatio, ...style }}
    >
      <img
        src={resolvedSrc}
        srcSet={resolvedSrcSet}
        sizes={resolvedSrcSet ? sizes : undefined}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setErrored(true);
          setLoaded(true);
        }}
        className={`${styles.image} ${loaded ? styles.imageLoaded : ''} ${className}`.trim()}
        {...rest}
      />
    </div>
  );
};
