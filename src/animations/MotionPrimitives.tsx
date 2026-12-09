import React, { createContext, useContext, useMemo } from 'react';
import { motion, MotionConfig, type HTMLMotionProps } from 'motion/react';
import { MOTION_PROFILES, MotionProfileId, MotionProfileSpec } from './motionProfiles';
import { useReducedMotion } from './useReducedMotion';

const SiteMotionContext = createContext<MotionProfileSpec>(
  MOTION_PROFILES['cinematic-editorial']
);

export function useSiteMotionProfile(): MotionProfileSpec {
  return useContext(SiteMotionContext);
}

export const SiteMotionProvider: React.FC<{
  profileId: MotionProfileId;
  children: React.ReactNode;
}> = ({ profileId, children }) => {
  const profile = useMemo(
    () => MOTION_PROFILES[profileId] ?? MOTION_PROFILES['cinematic-editorial'],
    [profileId]
  );

  return (
    <SiteMotionContext.Provider value={profile}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SiteMotionContext.Provider>
  );
};

export type RevealVariant =
  | 'fade-up'
  | 'fade-in'
  | 'clip-curtain'
  | 'scale-soft'
  | 'slide-x';

export interface RevealOnScrollProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delaySec?: number;
  className?: string;
  once?: boolean;
}

/**
 * Profile-aware viewport entrance primitive.
 * Automatically adapts timing/easing to the active website's MotionProfileSpec
 * and disables spatial displacement when prefers-reduced-motion is enabled.
 */
export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  children,
  variant = 'fade-up',
  delaySec = 0,
  className,
  once = true,
}) => {
  const profile = useSiteMotionProfile();
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const offset = profile.revealOffsetPx;
  const initialMap = {
    'fade-up': { opacity: 0, y: offset },
    'fade-in': { opacity: 0 },
    'clip-curtain': { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
    'scale-soft': { opacity: 0, scale: 0.96, y: offset * 0.5 },
    'slide-x': { opacity: 0, x: -offset },
  } as const;

  const animateMap = {
    'fade-up': { opacity: 1, y: 0 },
    'fade-in': { opacity: 1 },
    'clip-curtain': { opacity: 1, clipPath: 'inset(0 0 0% 0)' },
    'scale-soft': { opacity: 1, scale: 1, y: 0 },
    'slide-x': { opacity: 1, x: 0 },
  } as const;

  return (
    <motion.div
      className={className}
      initial={initialMap[variant]}
      whileInView={animateMap[variant]}
      viewport={{ once, amount: 0.14 }}
      transition={{
        duration: profile.revealDuration,
        delay: delaySec,
        ease: profile.easeCurve,
      }}
    >
      {children}
    </motion.div>
  );
};

export const SitePageTransition: React.FC<{
  routeKey: string;
  children: React.ReactNode;
  className?: string;
}> = ({ routeKey, children, className }) => {
  const profile = useSiteMotionProfile();
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      key={routeKey}
      className={className}
      initial={{ opacity: 0, y: Math.round(profile.revealOffsetPx * 0.5) }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: Math.min(0.55, profile.revealDuration * 0.8),
        ease: profile.easeCurve,
      }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const profile = useSiteMotionProfile();
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: profile.staggerStepSec,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const profile = useSiteMotionProfile();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: profile.revealOffsetPx * 0.75 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: profile.revealDuration * 0.85,
            ease: profile.easeCurve,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
};

export const KineticHover: React.FC<HTMLMotionProps<'div'>> = ({
  children,
  ...rest
}) => {
  const profile = useSiteMotionProfile();
  const reduced = useReducedMotion();

  return (
    <motion.div
      whileHover={reduced ? undefined : { scale: profile.hoverScale }}
      whileTap={reduced ? undefined : { scale: profile.tapScale }}
      transition={profile.spring}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
