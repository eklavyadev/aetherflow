import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Currency, BillingCycle } from '../types';

interface PricingContextType {
  currency: Currency;
  billingCycle: BillingCycle;
  setCurrency: (currency: Currency) => void;
  setBillingCycle: (cycle: BillingCycle) => void;
}

const PricingContext = createContext<PricingContextType | undefined>(undefined);

export function PricingProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>('USD');
  const [billingCycle, setBillingCycleState] = useState<BillingCycle>('monthly');

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
  }, []);

  const setBillingCycle = useCallback((b: BillingCycle) => {
    setBillingCycleState(b);
  }, []);

  return (
    <PricingContext.Provider value={{ currency, billingCycle, setCurrency, setBillingCycle }}>
      {children}
    </PricingContext.Provider>
  );
}

export function usePricing() {
  const context = useContext(PricingContext);
  if (!context) {
    throw new Error('usePricing must be used within a PricingProvider');
  }
  return context;
}
