import { useState } from 'react';
import { PricingProvider, usePricing } from '../context/PricingContext';
import CurrencySwitcher from './CurrencySwitcher';
import BillingToggle from './BillingToggle';
import PricingCard from './PricingCard';
import { PlanId } from '../types';
import { pricingMatrix, calculatePrice, formatPrice } from '../lib/pricing';
import { Check, X, ShieldCheck, Sparkles, Database } from 'lucide-react';

function PricingInner() {
  const { currency, billingCycle } = usePricing();
  const [successPlan, setSuccessPlan] = useState<{ id: PlanId; name: string } | null>(null);

  const handleSelectPlan = (planId: PlanId, name: string) => {
    setSuccessPlan({ id: planId, name });
  };

  const handleClose = () => {
    setSuccessPlan(null);
  };

  // Determine dynamic price parameters for the modal
  let priceText = '';
  let cycleText = '';
  if (successPlan) {
    const config = pricingMatrix[currency][successPlan.id];
    const price = calculatePrice(config.baseRate, config.regionalMultiplier, billingCycle === 'annual');
    priceText = formatPrice(price, currency);
    cycleText = billingCycle === 'annual' ? 'Billed Annually (20% Savings Applied)' : 'Billed Monthly';
  }

  return (
    <section 
      id="pricing" 
      className="py-24 bg-transparent relative overflow-hidden border-t border-mystic-mint/10"
    >
      {/* Glow decorative graphics */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-deep-saffron/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-mystic-mint/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light border border-mystic-mint/10 mb-4 text-[10px] font-mono text-deep-saffron tracking-wider uppercase">
            Flexible Subscriptions
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold tracking-tight text-mystic-mint mb-6">
            Predictable, Matrix-Driven <br />
            Enterprise Pricing
          </h2>
          <p className="text-base text-mystic-mint/60 leading-relaxed font-sans">
            Choose a subscription tier optimized for your transaction and schema processing volume. No surprise API charges or credits logic.
          </p>
        </div>

        {/* Pricing Switcher Controls Panel */}
        <div 
          id="pricing-controls"
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
        >
          <BillingToggle />
          <div className="hidden sm:block h-6 w-px bg-mystic-mint/15" />
          <CurrencySwitcher />
        </div>

        {/* Pricing Grid */}
        <div 
          id="pricing-cards-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch w-full max-w-6xl mx-auto"
        >
          {/* Starter Plan */}
          <PricingCard
            planId="starter"
            name="Starter"
            description="Perfect for developers looking to automate initial spreadsheet and webhook integrations."
            features={[
              '10,000 processed rows / mo',
              '3 active AI Agents',
              'Core Webhook & SFTP connectors',
              '< 1.5s latency threshold',
              'Standard email support',
            ]}
            ctaText="Deploy Starter"
            onSelectPlan={handleSelectPlan}
          />

          {/* Professional Plan (Recommended) */}
          <PricingCard
            planId="professional"
            name="Professional"
            description="Built for production networks running continuous syncs and complex cognitive parsing."
            features={[
              '150,000 processed rows / mo',
              'Unlimited active AI Agents',
              'Cognitive OCR & table extraction',
              'Relational Database destinations',
              '24/7 Slack channel support',
            ]}
            ctaText="Upgrade Pro"
            isRecommended={true}
            onSelectPlan={handleSelectPlan}
          />

          {/* Enterprise Plan */}
          <PricingCard
            planId="enterprise"
            name="Enterprise"
            description="Designed for high-throughput platforms requiring dedicated SLA and strict SOC-2 parameters."
            features={[
              'Unlimited rows & custom throughput',
              'Multi-region failover nodes',
              'Custom fine-tuned cognitive models',
              'SOC-2 Type II audit logging package',
              'Shared engineering team SLA',
            ]}
            ctaText="Contact Enterprise"
            onSelectPlan={handleSelectPlan}
          />
        </div>

      </div>

      {/* Subscription Success Modal overlay */}
      {successPlan && (
        <div 
          id="subscription-success-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-oceanic-noir/80 backdrop-blur-md transition-all duration-300"
        >
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-deep-saffron bg-[#11222C] p-8 text-center shadow-2xl glow-saffron transition-transform duration-300 transform scale-100 flex flex-col items-center">
            
            {/* Close Button */}
            <button
              id="close-success-modal"
              type="button"
              onClick={handleClose}
              className="absolute top-4 right-4 p-1 rounded-lg text-mystic-mint/40 hover:text-deep-saffron hover:bg-mystic-mint/5 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing Accent Icon */}
            <div className="w-14 h-14 rounded-full bg-deep-saffron/10 border border-deep-saffron/30 flex items-center justify-center text-deep-saffron mb-6 animate-pulse">
              <Database className="w-7 h-7" />
            </div>

            {/* Modal Heading */}
            <h3 className="font-mono text-xl font-bold text-mystic-mint uppercase tracking-wider mb-2">
              Pipeline Provisioning Activated
            </h3>
            
            <p className="text-xs text-mystic-mint/50 font-sans mb-6">
              AetherFlow AI Agent nodes are spawning to handle your transactional stream.
            </p>

            {/* Interactive Package Metadata Card */}
            <div className="w-full bg-oceanic-noir/60 rounded-xl p-5 border border-mystic-mint/5 text-left mb-6 font-mono">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] uppercase tracking-widest text-mystic-mint/40 font-bold">Selected Subscription:</span>
                <span className="text-xs font-bold text-deep-saffron uppercase tracking-wider">{successPlan.name} Package</span>
              </div>
              <div className="flex justify-between items-baseline mb-3">
                <span className="text-[10px] uppercase tracking-widest text-mystic-mint/40 font-bold">Calculated Tariff Rate:</span>
                <span className="text-2xl font-bold text-mystic-mint">{priceText}<span className="text-xs text-mystic-mint/40 font-normal">/mo</span></span>
              </div>
              <div className="h-px bg-mystic-mint/5 w-full my-3" />
              <div className="flex justify-between items-center text-[10px] text-mystic-mint/50">
                <span className="uppercase tracking-widest">Billing cycle:</span>
                <span className="text-deep-saffron">{cycleText}</span>
              </div>
            </div>

            {/* Information Message */}
            <div className="flex gap-2.5 items-start bg-deep-saffron/5 border border-deep-saffron/10 rounded-lg p-3.5 text-left w-full mb-6 text-xs text-mystic-mint/85 leading-relaxed font-sans">
              <Sparkles className="w-4 h-4 text-deep-saffron flex-shrink-0 mt-0.5" />
              <span>
                <strong>Instant Provisioning:</strong> Sandbox access is activated automatically. Schema templates and pipeline sync configurations are available immediately.
              </span>
            </div>

            {/* Primary Action Button */}
            <button
              id="success-modal-primary-btn"
              type="button"
              onClick={handleClose}
              className="w-full py-3.5 rounded-lg bg-deep-saffron text-oceanic-noir font-mono font-bold text-sm tracking-wide transition-all duration-200 hover:bg-deep-saffron/90 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Launch Sandboxed Workspace
            </button>

            {/* Extra assurance */}
            <span className="text-[9px] font-mono uppercase tracking-wider text-mystic-mint/35 mt-4">
              SECURE DEPLOYMENT PROTOCOL • NO CARD BILLED TODAY
            </span>

          </div>
        </div>
      )}
    </section>
  );
}

export default function Pricing() {
  return (
    <PricingProvider>
      <PricingInner />
    </PricingProvider>
  );
}
