import { PricingProvider } from '../context/PricingContext';
import CurrencySwitcher from './CurrencySwitcher';
import BillingToggle from './BillingToggle';
import PricingCard from './PricingCard';

export default function Pricing() {
  return (
    <PricingProvider>
      <section 
        id="pricing" 
        className="py-24 bg-oceanic-noir/70 relative overflow-hidden border-t border-mystic-mint/10 backdrop-blur-[2px]"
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
            />
          </div>

        </div>
      </section>
    </PricingProvider>
  );
}
