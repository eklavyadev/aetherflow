import { usePricing } from '../context/PricingContext';

export default function BillingToggle() {
  const { billingCycle, setBillingCycle } = usePricing();
  const isAnnual = billingCycle === 'annual';

  return (
    <div className="inline-flex items-center gap-4">
      {/* Container holding the sliding toggle */}
      <div className="relative glass-panel rounded-full p-1 flex items-center h-11 w-64 border border-mystic-mint/10">
        
        {/* Sliding background pill */}
        <div 
          className={`
            absolute top-1 bottom-1 rounded-full bg-deep-saffron transition-all duration-300 ease-in-out
            ${isAnnual ? 'left-32 right-1' : 'left-1 right-32'}
          `}
        />

        {/* Monthly Button */}
        <button
          id="billing-monthly-button"
          type="button"
          onClick={() => setBillingCycle('monthly')}
          className={`
            relative z-10 w-1/2 h-full text-[10px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 text-center
            ${!isAnnual ? 'text-oceanic-noir' : 'text-mystic-mint/50 hover:text-mystic-mint'}
          `}
        >
          Monthly
        </button>

        {/* Annual Button */}
        <button
          id="billing-annual-button"
          type="button"
          onClick={() => setBillingCycle('annual')}
          className={`
            relative z-10 w-1/2 h-full text-[10px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 text-center
            ${isAnnual ? 'text-oceanic-noir' : 'text-mystic-mint/50 hover:text-mystic-mint'}
          `}
        >
          Annual
        </button>
      </div>

      {/* Discount Badge */}
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-deep-saffron/10 border border-deep-saffron/25 text-[10px] font-mono font-bold text-deep-saffron uppercase tracking-widest animate-pulse">
        Save 20%
      </span>
    </div>
  );
}
