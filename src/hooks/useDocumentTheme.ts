import { useEffect } from 'react';

export const VND_TO_EUR_RATE = 25000;

const eurFormatter = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function toEurValue(amount: number): number {
  if (!Number.isFinite(amount) || amount === 0) return 0;
  // Base prices in catalog are stored in VND-scale integers (>= 1000); convert cleanly at 1 € = 25.000
  if (Math.abs(amount) >= 1000) {
    return amount / VND_TO_EUR_RATE;
  }
  return amount;
}

export function formatEur(amount: number): string {
  return eurFormatter.format(toEurValue(amount));
}

// Kept as formatVnd export name for zero-breakage compatibility across all 24 pages; outputs German Euro (€)
export function formatVnd(amount: number): string {
  return formatEur(amount);
}

export function useDocumentTheme(title: string, bgColor: string) {
  useEffect(() => {
    const prevTitle = document.title;
    const prevBg = document.body.style.backgroundColor;
    document.title = title;
    document.body.style.backgroundColor = bgColor;
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      document.body.style.backgroundColor = prevBg;
    };
  }, [title, bgColor]);
}

export function scrollToSection(sectionId: string): void {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}
