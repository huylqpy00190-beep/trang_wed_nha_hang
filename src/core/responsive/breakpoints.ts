export const BREAKPOINTS = {
  xs: 0,
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export type BreakpointKey = keyof typeof BREAKPOINTS;

export const BREAKPOINT_ORDER: readonly BreakpointKey[] = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
  '2xl',
] as const;

export interface ViewportPreset {
  id: 'mobile' | 'tablet' | 'laptop' | 'desktop';
  label: string;
  width: number;
  height: number;
  breakpoint: BreakpointKey;
}

export const VIEWPORT_PRESETS: readonly ViewportPreset[] = [
  { id: 'mobile', label: 'Mobile (390px)', width: 390, height: 844, breakpoint: 'xs' },
  { id: 'tablet', label: 'Tablet (768px)', width: 768, height: 1024, breakpoint: 'md' },
  { id: 'laptop', label: 'Laptop (1120px)', width: 1120, height: 760, breakpoint: 'lg' },
  { id: 'desktop', label: 'Wide Desktop (1440px)', width: 1440, height: 900, breakpoint: 'xl' },
] as const;

export function resolveBreakpointFromWidth(width: number): BreakpointKey {
  if (width >= BREAKPOINTS['2xl']) return '2xl';
  if (width >= BREAKPOINTS.xl) return 'xl';
  if (width >= BREAKPOINTS.lg) return 'lg';
  if (width >= BREAKPOINTS.md) return 'md';
  if (width >= BREAKPOINTS.sm) return 'sm';
  return 'xs';
}

export function minWidthQuery(bp: Exclude<BreakpointKey, 'xs'>): string {
  return `(min-width: ${BREAKPOINTS[bp]}px)`;
}

export function maxWidthQuery(bp: Exclude<BreakpointKey, 'xs'>): string {
  return `(max-width: ${BREAKPOINTS[bp] - 0.02}px)`;
}
