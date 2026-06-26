import { useEffect, useState, useRef } from 'react';
import { Layers, Clock, ShieldCheck, Users } from 'lucide-react';

interface CounterProps {
  value: number;
  duration?: number;
}

// Highly optimized counting component utilizing requestAnimationFrame for perfect 60FPS fluid counting
function AnimatedCounter({ value, duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Standard high-performance IntersectionObserver
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Use standard easeOutExpo timing formula for slow down at the end
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * value));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, value, duration]);

  return <span ref={elementRef} className="tabular-nums">{count.toLocaleString()}</span>;
}

export default function Metrics() {
  const metricsData = [
    {
      id: 1,
      label: 'Projects Automated',
      target: 480,
      suffix: '+',
      icon: Layers,
    },
    {
      id: 2,
      label: 'Hours Dev Time Saved',
      target: 24,
      suffix: 'k+',
      suffix2: 'hrs',
      icon: Clock,
    },
    {
      id: 3,
      label: 'Extraction Accuracy',
      target: 99,
      suffix: '.98%',
      icon: ShieldCheck,
    },
    {
      id: 4,
      label: 'Active Enterprise Teams',
      target: 140,
      suffix: '+',
      icon: Users,
    }
  ];

  return (
    <section 
      id="metrics" 
      className="py-20 bg-oceanic-noir/70 relative overflow-hidden border-t border-mystic-mint/10 backdrop-blur-[2px]"
    >
      {/* Soft gradient backgrounds */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[350px] h-[350px] bg-deep-saffron/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[350px] h-[350px] bg-mystic-mint/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Metric Cards Grid Layout */}
        <div 
          id="metrics-grid"
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mx-auto"
        >
          {metricsData.map((m) => {
            const Icon = m.icon;
            return (
              <div
                id={`metric-item-${m.id}`}
                key={m.id}
                className="glass-panel p-6 sm:p-8 rounded-2xl border border-mystic-mint/10 text-center flex flex-col items-center justify-center shadow-lg hover:border-mystic-mint/20 transition-all duration-300 group"
              >
                {/* Micro SVG Icon */}
                <div className="w-10 h-10 rounded-xl bg-mystic-mint/5 border border-mystic-mint/10 flex items-center justify-center text-deep-saffron mb-4 group-hover:scale-115 transition-transform duration-300">
                  <Icon className="w-5 h-5" />
                </div>

                {/* Counter Value */}
                <div className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold text-mystic-mint mb-2 flex items-baseline justify-center tracking-tight gap-1">
                  <AnimatedCounter value={m.target} />
                  <span className="text-deep-saffron">{m.suffix}</span>
                  {m.suffix2 && <span className="text-deep-saffron text-2xl sm:text-3xl lg:text-4xl">{m.suffix2}</span>}
                </div>

                {/* Label description */}
                <p className="text-xs font-mono uppercase tracking-wider text-mystic-mint/45 font-medium">
                  {m.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
