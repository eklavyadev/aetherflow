import { Quote, Sparkles } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Moving our ingestion pipeline to AetherFlow cut our developer overhead in half. AI-based schema parsing automatically resolves invoice discrepancies before they ever hit our Postgres instances.",
    author: "Elena Rostova",
    role: "VP of Data Platforms",
    company: "VertexLabs",
    accent: "border-deep-saffron"
  },
  {
    id: 2,
    quote: "The cognitive parser is a game changer. We process over 100,000 dense bank statements every day, and our accuracy skyrocketed from 94% with standard legacy OCR to a solid 99.98%.",
    author: "Siddharth Nair",
    role: "Chief Architect",
    company: "QuantCore",
    accent: "border-mystic-mint"
  },
  {
    id: 3,
    quote: "AetherFlow solved our custom data-mapping issues overnight. Instead of updating rigid Python mapping scripts on every partner schema update, the self-healing agents adjust schemas automatically.",
    author: "Marcus Vance",
    role: "Director of Integrations",
    company: "LogiChain",
    accent: "border-deep-saffron"
  }
];

export default function Testimonials() {
  return (
    <section 
      id="testimonials" 
      className="py-24 bg-oceanic-noir/70 relative overflow-hidden border-t border-mystic-mint/10 backdrop-blur-[2px]"
    >
      {/* Decorative ambient glowing grids */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-mystic-mint/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-deep-saffron/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light border border-mystic-mint/10 mb-4 text-[10px] font-mono text-deep-saffron tracking-wider uppercase">
            Customer Success
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold tracking-tight text-mystic-mint mb-6">
            Endorsed by Top <br />
            Data Architects
          </h2>
          <p className="text-base text-mystic-mint/60 font-sans">
            Hear from engineering and product leaders who swapped brittle pipelines for autonomous AI workflows.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div 
          id="testimonials-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mx-auto items-stretch"
        >
          {testimonials.map((t) => (
            <div
              id={`testimonial-card-${t.id}`}
              key={t.id}
              className="glass-panel hover:bg-oceanic-noir/80 border border-mystic-mint/10 hover:border-mystic-mint/20 hover:translate-y-[-4px] transition-all duration-300 p-8 rounded-2xl flex flex-col justify-between text-left shadow-xl"
            >
              {/* Quote Mark */}
              <div className="flex justify-between items-center mb-6">
                <span className="p-2.5 rounded-xl bg-mystic-mint/5 text-deep-saffron">
                  <Quote className="w-5 h-5 transform rotate-180" />
                </span>
                <span className="flex items-center gap-1 font-mono text-[9px] text-mystic-mint/30 uppercase tracking-widest">
                  <Sparkles className="w-3 h-3 text-deep-saffron" /> Verified Partner
                </span>
              </div>

              {/* Blockquote Quote Body */}
              <blockquote className="text-sm text-mystic-mint/80 leading-relaxed font-sans flex-grow mb-8 italic">
                "{t.quote}"
              </blockquote>

              {/* Author Info block */}
              <div className="border-t border-mystic-mint/15 pt-5 flex items-center gap-3.5">
                {/* Simulated Monogram Avatar */}
                <div className="w-10 h-10 rounded-full bg-deep-saffron/10 border border-deep-saffron/20 flex items-center justify-center font-mono font-bold text-xs text-deep-saffron uppercase">
                  {t.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <cite className="not-italic font-mono text-xs font-bold text-mystic-mint block">{t.author}</cite>
                  <span className="text-[10px] font-sans text-mystic-mint/45 block mt-0.5">{t.role}, <span className="font-semibold text-deep-saffron/85">{t.company}</span></span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
