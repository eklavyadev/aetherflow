import { ArrowRight, Sparkles, Activity } from 'lucide-react';

export default function CTA() {
  return (
    <section 
      id="cta" 
      className="py-24 bg-oceanic-noir/70 relative overflow-hidden border-t border-mystic-mint/10 backdrop-blur-[2px]"
    >
      {/* Visual background decorative glow circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-deep-saffron/10 rounded-full blur-[180px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-0 bottom-0 left-0 right-0 pointer-events-none opacity-5 bg-[radial-gradient(ellipse_at_center,rgba(217,232,226,0.15)_0%,transparent_80%)]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Sparkles micro-badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-panel-light border border-mystic-mint/10 mb-6 text-xs font-mono text-mystic-mint tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-deep-saffron" />
          START DEPLOYING TODAY
        </div>

        {/* Large Converting Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold tracking-tight text-mystic-mint mb-6">
          Ready to Automate Your <br />
          Enterprise Data Workflows?
        </h2>

        {/* Short support paragraph */}
        <p className="text-base sm:text-lg text-mystic-mint/65 max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
          Join high-growth infrastructure and analytics teams who run sub-millisecond, self-healing pipeline schemas on AetherFlow. Deploy your first agent for free.
        </p>

        {/* Button block */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <a
            id="cta-primary-button"
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-deep-saffron text-oceanic-noir font-mono font-bold text-sm tracking-wide transition-all duration-200 hover:bg-deep-saffron/95 hover:translate-y-[-2px] active:translate-y-0 shadow-lg shadow-deep-saffron/15 focus:ring-2 focus:ring-deep-saffron focus:ring-offset-2"
          >
            Start Deploying Free
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            id="cta-secondary-button"
            href="#faq"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-4 rounded-lg glass-panel text-mystic-mint font-mono text-sm tracking-wide transition-all duration-200 hover:bg-mystic-mint/10 hover:translate-y-[-2px] active:translate-y-0"
          >
            Read Documentation
          </a>
        </div>

        {/* Micro status confirmation */}
        <div className="flex items-center justify-center gap-2.5 mt-8 font-mono text-[10px] text-mystic-mint/45">
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex rounded-full h-2 w-2 bg-mystic-mint/60"></span>
          </span>
          <Activity className="w-3.5 h-3.5 text-mystic-mint/30" />
          NO CREDIT CARD REQUIRED • SOC-2 COMPLIANT RUNTIME
        </div>

      </div>
    </section>
  );
}
