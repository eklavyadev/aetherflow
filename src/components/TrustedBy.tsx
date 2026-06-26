import { Database, Cpu, Hexagon, BarChart2, Layers, Shuffle } from 'lucide-react';

const brands = [
  { name: 'AetherDB', icon: Database },
  { name: 'QuantCore', icon: BarChart2 },
  { name: 'VertexLabs', icon: Cpu },
  { name: 'Siphon', icon: Layers },
  { name: 'HexaData', icon: Hexagon },
  { name: 'LogiChain', icon: Shuffle },
];

export default function TrustedBy() {
  return (
    <section 
      id="trusted-by" 
      className="py-12 border-y border-mystic-mint/10 bg-oceanic-noir/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col items-center">
        <h2 className="text-xs font-mono uppercase tracking-widest text-mystic-mint/45 text-center">
          Trusted by high-throughput data & infrastructure teams worldwide
        </h2>
      </div>

      {/* Infinite Marquee Loop */}
      <div className="relative flex overflow-x-hidden w-full">
        {/* We double the elements to ensure a continuous, gap-free infinite scroll */}
        <div className="flex gap-16 py-4 animate-marquee whitespace-nowrap min-w-full justify-around shrink-0 items-center">
          {brands.map((brand, idx) => {
            const Icon = brand.icon;
            return (
              <div 
                key={`b1-${idx}`} 
                className="flex items-center gap-2.5 text-mystic-mint/40 hover:text-mystic-mint/80 transition-colors duration-200 cursor-pointer"
              >
                <Icon className="w-5 h-5 text-deep-saffron/80" />
                <span className="font-mono text-sm font-bold tracking-wider uppercase">{brand.name}</span>
              </div>
            );
          })}
        </div>

        <div className="flex gap-16 py-4 animate-marquee whitespace-nowrap min-w-full justify-around shrink-0 items-center" aria-hidden="true">
          {brands.map((brand, idx) => {
            const Icon = brand.icon;
            return (
              <div 
                key={`b2-${idx}`} 
                className="flex items-center gap-2.5 text-mystic-mint/40 hover:text-mystic-mint/80 transition-colors duration-200 cursor-pointer"
              >
                <Icon className="w-5 h-5 text-deep-saffron/80" />
                <span className="font-mono text-sm font-bold tracking-wider uppercase">{brand.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fading side gradients to hide clipping edges */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-oceanic-noir to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-oceanic-noir to-transparent pointer-events-none z-10" />
    </section>
  );
}
