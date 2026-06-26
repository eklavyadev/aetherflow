import { Database, Cpu, Hexagon, BarChart2, Layers, Shuffle, Zap, Cloud, Globe, Code, Terminal } from 'lucide-react';

const brands = [
  { name: 'AetherDB', icon: Database, color: '#FF9932' },
  { name: 'QuantCore', icon: BarChart2, color: '#D9E8E2' },
  { name: 'VertexLabs', icon: Cpu, color: '#FF9932' },
  { name: 'Siphon', icon: Layers, color: '#D9E8E2' },
  { name: 'HexaData', icon: Hexagon, color: '#FF9932' },
  { name: 'LogiChain', icon: Shuffle, color: '#D9E8E2' },
  { name: 'NeuralNet', icon: Zap, color: '#FF9932' },
  { name: 'CloudScale', icon: Cloud, color: '#D9E8E2' },
  { name: 'GlobalFlow', icon: Globe, color: '#FF9932' },
  { name: 'DevOps', icon: Terminal, color: '#D9E8E2' },
  { name: 'CodeBase', icon: Code, color: '#FF9932' },
  { name: 'DataSync', icon: Layers, color: '#D9E8E2' },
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
                className="flex items-center gap-2.5 text-mystic-mint/40 hover:text-mystic-mint/80 transition-all duration-300 cursor-pointer group"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="relative">
                  <Icon 
                    className="w-6 h-6 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12" 
                    style={{ color: brand.color }}
                  />
                  <div className="absolute inset-0 bg-deep-saffron/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <span className="font-mono text-sm font-bold tracking-wider uppercase group-hover:tracking-widest transition-all duration-300">{brand.name}</span>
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
                className="flex items-center gap-2.5 text-mystic-mint/40 hover:text-mystic-mint/80 transition-all duration-300 cursor-pointer group"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="relative">
                  <Icon 
                    className="w-6 h-6 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12" 
                    style={{ color: brand.color }}
                  />
                  <div className="absolute inset-0 bg-deep-saffron/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <span className="font-mono text-sm font-bold tracking-wider uppercase group-hover:tracking-widest transition-all duration-300">{brand.name}</span>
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
