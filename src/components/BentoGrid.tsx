import { LucideIcon } from 'lucide-react';

interface BentoGridProps {
  features: {
    id: number;
    title: string;
    description: string;
    metric: string;
    icon: LucideIcon;
    color: string;
  }[];
  activeIndex: number;
  setActiveIndex: (id: number) => void;
}

export default function BentoGrid({ features, activeIndex, setActiveIndex }: BentoGridProps) {
  // Let's create an asymmetric column assignment for the Bento items to make it look extremely bespoke
  const getColSpan = (id: number) => {
    switch (id) {
      case 0: return 'col-span-12 lg:col-span-7';
      case 1: return 'col-span-12 lg:col-span-5';
      case 2: return 'col-span-12 lg:col-span-5';
      case 3: return 'col-span-12 lg:col-span-7';
      case 4: return 'col-span-12 lg:col-span-6';
      case 5: return 'col-span-12 lg:col-span-6';
      default: return 'col-span-12';
    }
  };

  return (
    <div 
      id="bento-grid" 
      className="grid grid-cols-12 gap-6 w-full"
    >
      {features.map((feature) => {
        const Icon = feature.icon;
        const isActive = activeIndex === feature.id;

        return (
          <div
            id={`bento-card-${feature.id}`}
            key={feature.id}
            onMouseEnter={() => setActiveIndex(feature.id)}
            className={`
              ${getColSpan(feature.id)}
              relative overflow-hidden rounded-2xl p-6 flex flex-col justify-between h-80 cursor-pointer
              transition-all duration-300 ease-out border
              ${isActive 
                ? 'bg-oceanic-noir/90 border-deep-saffron glow-saffron scale-[1.02] z-20' 
                : 'glass-panel hover:bg-oceanic-noir/80 border-mystic-mint/10 hover:border-mystic-mint/25 scale-100 z-10'
              }
            `}
          >
            {/* Visual background gradient grid pattern inside the active card for premium design */}
            {isActive && (
              <div 
                className="absolute inset-0 pointer-events-none opacity-10 transition-opacity duration-300"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, rgba(255, 153, 50, 0.15) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255, 153, 50, 0.15) 1px, transparent 1px)
                  `,
                  backgroundSize: '24px 24px',
                }}
              />
            )}

            {/* Glowing orb behind active icon */}
            <div 
              className={`
                absolute -top-12 -left-12 w-28 h-28 rounded-full blur-2xl transition-all duration-500
                ${isActive ? 'bg-deep-saffron/20' : 'bg-transparent'}
              `} 
            />

            {/* Card Content Top: Icon + Metric */}
            <div className="relative flex items-center justify-between w-full">
              <div 
                className={`
                  p-3 rounded-xl transition-all duration-300 border
                  ${isActive 
                    ? 'bg-deep-saffron/10 border-deep-saffron/30 text-deep-saffron' 
                    : 'bg-mystic-mint/5 border-mystic-mint/10 text-mystic-mint'
                  }
                `}
              >
                <Icon className="w-6 h-6" />
              </div>
              <span className={`
                font-mono text-xs font-bold tracking-wider px-3 py-1 rounded-full border
                ${isActive 
                  ? 'bg-deep-saffron/10 border-deep-saffron/20 text-deep-saffron' 
                  : 'bg-mystic-mint/5 border-mystic-mint/10 text-mystic-mint/65'
                }
              `}>
                {feature.metric}
              </span>
            </div>

            {/* Card Content Bottom: Title + Description */}
            <div className="relative mt-8">
              <h3 className={`
                text-lg font-mono font-bold tracking-tight mb-2 transition-colors duration-200
                ${isActive ? 'text-deep-saffron' : 'text-mystic-mint'}
              `}>
                {feature.title}
              </h3>
              <p className="text-sm text-mystic-mint/75 leading-relaxed font-sans">
                {feature.description}
              </p>
            </div>

            {/* Interactive edge-lighting line effect */}
            <div 
              className={`
                absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-300
                ${isActive ? 'bg-gradient-to-r from-deep-saffron via-mystic-mint to-deep-saffron' : 'bg-transparent'}
              `}
            />
          </div>
        );
      })}
    </div>
  );
}
