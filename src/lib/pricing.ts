import { Currency, PlanId, PricingConfig } from '../types';

export const pricingMatrix: Record<Currency, Record<PlanId, PricingConfig>> = {
  USD: {
    starter: { baseRate: 19, regionalMultiplier: 1.0, annualDiscount: 0.20 },
    professional: { baseRate: 49, regionalMultiplier: 1.0, annualDiscount: 0.20 },
    enterprise: { baseRate: 149, regionalMultiplier: 1.0, annualDiscount: 0.20 },
  },
  INR: {
    starter: { baseRate: 19, regionalMultiplier: 80.0, annualDiscount: 0.20 },
    professional: { baseRate: 49, regionalMultiplier: 80.0, annualDiscount: 0.20 },
    enterprise: { baseRate: 149, regionalMultiplier: 80.0, annualDiscount: 0.20 },
  },
  EUR: {
    starter: { baseRate: 19, regionalMultiplier: 0.9, annualDiscount: 0.20 },
    professional: { baseRate: 49, regionalMultiplier: 0.9, annualDiscount: 0.20 },
    enterprise: { baseRate: 149, regionalMultiplier: 0.9, annualDiscount: 0.20 },
  }
};

export const currencySymbols: Record<Currency, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
};

export function calculatePrice(
  basePrice: number,
  regionalMultiplier: number,
  isAnnual: boolean
): number {
  const annualFactor = isAnnual ? 0.8 : 1.0;
  // Apply math formula and round
  return Math.round(basePrice * regionalMultiplier * annualFactor);
}

export function formatPrice(price: number, currency: Currency): string {
  const symbol = currencySymbols[currency];
  return `${symbol}${price.toLocaleString()}`;
}
