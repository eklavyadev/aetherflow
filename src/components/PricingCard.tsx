import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import PriceText from './PriceText';
import { PlanId } from '../types';

interface PricingCardProps {
  planId: PlanId;
  name: string;
  description: string;
  features: string[];
  ctaText: string;
  isRecommended?: boolean;
  onSelectPlan?: (planId: PlanId, name: string) => void;
}

const PricingCard = React.memo(function PricingCard({
  planId,
  name,
  description,
  features,
  ctaText,
  isRecommended = false,
  onSelectPlan,
}: PricingCardProps) {
  return (
    <div
      id={`pricing-card-${planId}`}
      className={`
        relative overflow-hidden rounded-2xl p-8 flex flex-col justify-between h-full border transition-all duration-300
        ${isRecommended 
          ? 'bg-oceanic-noir/90 border-deep-saffron glow-saffron translate-y-[-4px] md:scale-105 z-20' 
          : 'glass-panel border-mystic-mint/10 hover:border-mystic-mint/20 hover:translate-y-[-4px] scale-100 z-10'
        }
      `}
    >
      {/* Recommended Ribbon */}
      {isRecommended && (
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-deep-saffron text-oceanic-noir text-[9px] font-mono font-bold tracking-widest uppercase">
            POPULAR Choice
          </span>
        </div>
      )}

      {/* Card Header */}
      <div className="relative text-left">
        <h3 className="font-mono text-lg font-bold uppercase tracking-wider text-deep-saffron mb-2">
          {name}
        </h3>
        <p className="text-sm text-mystic-mint/60 leading-relaxed font-sans mb-6">
          {description}
        </p>

        {/* Pricing values - only the PriceText component will re-render! */}
        <div className="flex items-baseline gap-2 mb-8">
          <PriceText planId={planId} />
          <span className="font-mono text-xs text-mystic-mint/40">/ mo</span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-mystic-mint/10 w-full mb-8" />

      {/* Features Checklist */}
      <div className="text-left mb-8 flex-grow">
        <p className="font-mono text-[10px] text-mystic-mint/40 uppercase tracking-widest mb-4 font-bold">
          Included Features
        </p>
        <ul className="flex flex-col gap-3.5">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="p-0.5 rounded bg-mystic-mint/10 text-deep-saffron mt-0.5">
                <Check className="w-3.5 h-3.5" />
              </span>
              <span className="text-sm text-mystic-mint/80 font-sans leading-tight">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Call to action button */}
      <div className="relative">
        <button
          id={`pricing-card-cta-${planId}`}
          type="button"
          onClick={() => onSelectPlan && onSelectPlan(planId, name)}
          className={`
            w-full py-3.5 rounded-lg font-mono font-bold text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2
            ${isRecommended 
              ? 'bg-deep-saffron text-oceanic-noir hover:bg-deep-saffron/90 hover:scale-[1.01] active:scale-[0.99]' 
              : 'glass-panel text-mystic-mint hover:bg-mystic-mint/10 hover:scale-[1.01] active:scale-[0.99]'
            }
          `}
        >
          {ctaText}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
});

export default PricingCard;
