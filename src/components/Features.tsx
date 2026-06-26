import { useState } from 'react';
import BentoGrid from './BentoGrid';
import Accordion from './Accordion';
import { Workflow, Eye, Database, Cpu, Globe, BarChart2 } from 'lucide-react';

export const platformFeatures = [
  {
    id: 0,
    title: 'AI Workflow Automation',
    description: 'Build automated agents that process incoming file payloads, API streams, and emails without maintaining rigid pipelines.',
    metric: '12x Velocity',
    icon: Workflow,
    color: 'from-deep-saffron to-deep-saffron/40'
  },
  {
    id: 1,
    title: 'Smart OCR & Extraction',
    description: 'Extract deeply nested tables, raw logs, and invoices with custom AI heuristics that learn from layout variations.',
    metric: '99.98% Accuracy',
    icon: Eye,
    color: 'from-mystic-mint to-mystic-mint/40'
  },
  {
    id: 2,
    title: 'Knowledge Retrieval',
    description: 'Instantly index, chunk, embed, and search massive relational databases or vector store payloads with high precision.',
    metric: '< 80ms Latency',
    icon: Database,
    color: 'from-deep-saffron to-mystic-mint'
  },
  {
    id: 3,
    title: 'LLM Orchestration',
    description: 'Dynamically route prompt operations, validate structural output constraints, and manage costs across state-of-the-art models.',
    metric: 'Failover Routing',
    icon: Cpu,
    color: 'from-mystic-mint to-deep-saffron'
  },
  {
    id: 4,
    title: 'Self-Healing APIs',
    description: 'Auto-generate persistent, secure REST and GraphQL integrations that automatically adapt to schema evolution.',
    metric: 'Zero-Maintenance',
    icon: Globe,
    color: 'from-deep-saffron to-deep-saffron/20'
  },
  {
    id: 5,
    title: 'Real-time Analytics',
    description: 'Observe throughput rates, model performance curves, cost logs, and request latencies through high-fidelity dashboards.',
    metric: 'Audit-ready SOC2',
    icon: BarChart2,
    color: 'from-mystic-mint to-mystic-mint/20'
  }
];

export default function Features() {
  // Shared state that persists exactly across desktop/mobile transitions
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section 
      id="features" 
      className="py-24 bg-oceanic-noir relative overflow-hidden"
    >
      {/* Decorative ambient glowing grids */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-deep-saffron/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[450px] h-[450px] bg-mystic-mint/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light border border-mystic-mint/10 mb-4 text-[10px] font-mono text-deep-saffron tracking-wider uppercase">
            Platform Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold tracking-tight text-mystic-mint mb-6">
            Engineered for <br />
            Autonomous Execution
          </h2>
          <p className="text-base text-mystic-mint/60 leading-relaxed font-sans">
            Ditch fragile glue-code, cloud queues, and complex lambda architectures. Our fully managed AI Agents parse, evaluate, and sync files end-to-end.
          </p>
        </div>

        {/* Responsive Showcase Transformation */}
        {/* DESKTOP BENTO GRID (hidden on mobile, visible on md+) */}
        <div className="hidden md:block">
          <BentoGrid 
            features={platformFeatures} 
            activeIndex={activeIndex} 
            setActiveIndex={setActiveIndex} 
          />
        </div>

        {/* MOBILE ACCORDION (visible on mobile, hidden on md+) */}
        <div className="block md:hidden">
          <Accordion 
            features={platformFeatures} 
            activeIndex={activeIndex} 
            setActiveIndex={setActiveIndex} 
          />
        </div>

      </div>
    </section>
  );
}
