import { LucideIcon, ChevronDown } from 'lucide-react';

interface AccordionProps {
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

export default function Accordion({ features, activeIndex, setActiveIndex }: AccordionProps) {
  return (
    <div 
      id="mobile-accordion" 
      className="flex flex-col gap-4 w-full"
    >
      {features.map((feature) => {
        const Icon = feature.icon;
        const isActive = activeIndex === feature.id;

        return (
          <div
            id={`accordion-item-${feature.id}`}
            key={feature.id}
            className={`
              relative overflow-hidden rounded-xl transition-all duration-300 border
              ${isActive 
                ? 'bg-oceanic-noir border-deep-saffron glow-saffron' 
                : 'glass-panel border-mystic-mint/10'
              }
            `}
          >
            {/* Header Trigger */}
            <button
              id={`accordion-trigger-${feature.id}`}
              type="button"
              onClick={() => setActiveIndex(feature.id)}
              aria-expanded={isActive}
              aria-controls={`accordion-content-${feature.id}`}
              className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none"
            >
              <div className="flex items-center gap-3.5">
                <div 
                  className={`
                    p-2 rounded-lg transition-all duration-300 border
                    ${isActive 
                      ? 'bg-deep-saffron/10 border-deep-saffron/30 text-deep-saffron' 
                      : 'bg-mystic-mint/5 border-mystic-mint/10 text-mystic-mint/70'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`
                  font-mono text-sm font-bold tracking-tight transition-colors duration-200
                  ${isActive ? 'text-deep-saffron' : 'text-mystic-mint'}
                `}>
                  {feature.title}
                </span>
              </div>

              <ChevronDown 
                className={`
                  w-5 h-5 text-mystic-mint/40 transition-transform duration-300
                  ${isActive ? 'transform rotate-180 text-deep-saffron' : 'transform rotate-0'}
                `} 
              />
            </button>

            {/* Collapsible Content Area */}
            <div
              id={`accordion-content-${feature.id}`}
              role="region"
              aria-labelledby={`accordion-trigger-${feature.id}`}
              className={`
                transition-all duration-300 ease-in-out overflow-hidden
                ${isActive ? 'max-h-52 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}
              `}
            >
              <div className="px-5 pb-5 pt-1 border-t border-mystic-mint/5">
                <p className="text-sm text-mystic-mint/75 leading-relaxed font-sans mb-4">
                  {feature.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-mystic-mint/45 uppercase tracking-widest">
                    Performance Benchmark
                  </span>
                  <span className="font-mono text-xs font-bold text-deep-saffron px-2.5 py-0.5 rounded bg-deep-saffron/10 border border-deep-saffron/20">
                    {feature.metric}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
