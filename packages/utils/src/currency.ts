/**
 * Money is always stored/passed as integer minor units + currency code —
 * Engineering Standards §7. These helpers are the only place that crosses
 * between minor units and a display string.
 */
export function formatCurrency(amountMinorUnits: number, currency: string, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amountMinorUnits / 100);
}

export function toMinorUnits(amount: number): number {
  return Math.round(amount * 100);
}

export function fromMinorUnits(amountMinorUnits: number): number {
  return amountMinorUnits / 100;
}
