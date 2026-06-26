import { usePricing } from '../context/PricingContext';
import { pricingMatrix, calculatePrice, formatPrice } from '../lib/pricing';
import { PlanId } from '../types';

interface PriceTextProps {
  planId: PlanId;
}

export default function PriceText({ planId }: PriceTextProps) {
  const { currency, billingCycle } = usePricing();
  
  const isAnnual = billingCycle === 'annual';
  const config = pricingMatrix[currency][planId];
  
  const price = calculatePrice(config.baseRate, config.regionalMultiplier, isAnnual);
  const formattedPrice = formatPrice(price, currency);

  return (
    <span className="font-mono text-4xl sm:text-5xl font-bold text-mystic-mint tracking-tight transition-all duration-150">
      {formattedPrice}
    </span>
  );
}
