export const VND_TO_EUR_RATE = 25000;

const eurFormatter = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function toEurValue(amount: number): number {
  if (!Number.isFinite(amount) || amount === 0) return 0;
  if (Math.abs(amount) >= 1000) {
    return amount / VND_TO_EUR_RATE;
  }
  return amount;
}

export function formatEur(amount: number): string {
  return eurFormatter.format(toEurValue(amount));
}

export function formatVnd(amount: number): string {
  return formatEur(amount);
}

export function scrollToSection(sectionId: string): void {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}
