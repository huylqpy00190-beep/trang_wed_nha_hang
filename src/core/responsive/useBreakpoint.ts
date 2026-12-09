import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BREAKPOINTS,
  BreakpointKey,
  resolveBreakpointFromWidth,
} from './breakpoints';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mql = window.matchMedia(query);
    const handleChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
}

export interface BreakpointState {
  width: number;
  current: BreakpointKey;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isAtLeast: (bp: BreakpointKey) => boolean;
  isBelow: (bp: Exclude<BreakpointKey, 'xs'>) => boolean;
}

export function useBreakpoint(): BreakpointState {
  const [width, setWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : BREAKPOINTS.xl
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let rafId = 0;
    const handleResize = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        setWidth(window.innerWidth);
      });
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const current = useMemo(() => resolveBreakpointFromWidth(width), [width]);

  const isAtLeast = useCallback((bp: BreakpointKey) => width >= BREAKPOINTS[bp], [width]);
  const isBelow = useCallback(
    (bp: Exclude<BreakpointKey, 'xs'>) => width < BREAKPOINTS[bp],
    [width]
  );

  return useMemo(
    () => ({
      width,
      current,
      isMobile: width < BREAKPOINTS.md,
      isTablet: width >= BREAKPOINTS.md && width < BREAKPOINTS.lg,
      isDesktop: width >= BREAKPOINTS.lg,
      isAtLeast,
      isBelow,
    }),
    [current, isAtLeast, isBelow, width]
  );
}
