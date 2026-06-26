import { useState } from 'react';
import { Database, Cpu, ShieldCheck, Zap, Share2, ArrowRight, Play, Server, FileText } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Ingestion Engine',
    subtitle: 'Step 1: Input',
    description: 'Listen to incoming SFTP uploads, Webhook payloads, Google Sheets, S3 buckets, or direct REST payloads.',
    icon: Database,
    tech: 'SFTP, Webhooks, S3',
    color: '#FF9932' // deep-saffron
  },
  {
    id: 2,
    title: 'Cognitive Parser',
    subtitle: 'Step 2: AI Processing',
    description: 'Our proprietary model maps schemas, sanitizes text inputs, parses tables, and resolves semantic types.',
    icon: Cpu,
    tech: 'Gemini Flash, Text Embeddings',
    color: '#D9E8E2' // mystic-mint
  },
  {
    id: 3,
    title: 'Heuristics Guard',
    subtitle: 'Step 3: Validation',
    description: 'Verify outputs against rigid business schemas, check formatting rules, and trigger warnings on compliance outliers.',
    icon: ShieldCheck,
    tech: 'Zod Validator, Custom Rules',
    color: '#D9E8E2'
  },
  {
    id: 4,
    title: 'Self-Healing Sync',
    subtitle: 'Step 4: Automation',
    description: 'Auto-correct minor schemas drift, transform schemas, and execute workflow procedures in parallel.',
    icon: Zap,
    tech: 'Webhook Triggers, DB Routines',
    color: '#FF9932'
  },
  {
    id: 5,
    title: 'Data Delivery',
    subtitle: 'Step 5: Export',
    description: 'Export pristine structured JSON, write to Postgres, notify Slack, or push to downstream ERP networks.',
    icon: Share2,
    tech: 'REST, Kafka, Snowflake',
    color: '#FF9932'
  }
];

export default function Architecture() {
  const [activeStep, setActiveStep] = useState(2); // AI Processing active by default

  return (
    <section 
      id="architecture" 
      className="py-24 bg-oceanic-noir/95 relative border-t border-mystic-mint/10 overflow-hidden"
    >
      {/* Dynamic Keyframes for Flow Pulse */}
      <style>{`
        @keyframes pulse-flow {
          0% { stroke-dashoffset: 60; }
          100% { stroke-dashoffset: 0; }
        }
        .flow-path-animated {
          stroke-dasharray: 6, 12;
          animation: pulse-flow 2s linear infinite;
        }
      `}</style>

      {/* Decorative background grid element */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(217, 232, 226, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(217, 232, 226, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light border border-mystic-mint/10 mb-4 text-[10px] font-mono text-deep-saffron tracking-wider uppercase">
            Data Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold tracking-tight text-mystic-mint mb-6">
            Visualizing the <br />
            Execution Pipeline
          </h2>
          <p className="text-base text-mystic-mint/60 font-sans">
            Click on any pipeline junction to inspect the real-time parsing, validation, and delivery telemetry.
          </p>
        </div>

        {/* Desktop Interactive SVG Visualization Board */}
        <div className="w-full glass-panel rounded-2xl p-8 mb-12 hidden md:block border border-mystic-mint/10 shadow-2xl relative">
          
          {/* Node Connection Lines via absolute SVG backdrop */}
          <div className="absolute inset-0 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 1000 240" fill="none">
              {/* SVG Gradient definitions for pipes */}
              <defs>
                <linearGradient id="grad-active" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF9932" />
                  <stop offset="50%" stopColor="#D9E8E2" />
                  <stop offset="100%" stopColor="#FF9932" />
                </linearGradient>
                <linearGradient id="grad-inactive" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(217, 232, 226, 0.1)" />
                  <stop offset="100%" stopColor="rgba(217, 232, 226, 0.1)" />
                </linearGradient>
              </defs>

              {/* Step 1 to 2 */}
              <path d="M 160 120 L 320 120" stroke="url(#grad-active)" strokeWidth="2.5" />
              <path d="M 160 120 L 320 120" stroke="#FF9932" strokeWidth="3" className="flow-path-animated opacity-70" />

              {/* Step 2 to 3 */}
              <path d="M 360 120 L 520 120" stroke="url(#grad-active)" strokeWidth="2.5" />
              <path d="M 360 120 L 520 120" stroke="#D9E8E2" strokeWidth="3" className="flow-path-animated opacity-70" />

              {/* Step 3 to 4 */}
              <path d="M 560 120 L 720 120" stroke="url(#grad-active)" strokeWidth="2.5" />
              <path d="M 560 120 L 720 120" stroke="#D9E8E2" strokeWidth="3" className="flow-path-animated opacity-70" />

              {/* Step 4 to 5 */}
              <path d="M 760 120 L 920 120" stroke="url(#grad-active)" strokeWidth="2.5" />
              <path d="M 760 120 L 920 120" stroke="#FF9932" strokeWidth="3" className="flow-path-animated opacity-70" />
            </svg>
          </div>

          {/* Interactive Junction Nodes */}
          <div className="relative flex justify-between items-center z-20 min-h-[160px]">
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = activeStep === step.id;

              return (
                <button
                  id={`junction-node-${step.id}`}
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  type="button"
                  className="flex flex-col items-center group focus:outline-none"
                  style={{ width: '16%' }}
                >
                  <div 
                    className={`
                      w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 border
                      ${isActive 
                        ? 'bg-oceanic-noir border-deep-saffron glow-saffron scale-110' 
                        : 'glass-panel border-mystic-mint/10 hover:border-mystic-mint/30 hover:scale-105'
                      }
                    `}
                  >
                    <Icon 
                      className={`
                        w-7 h-7 transition-colors duration-300
                        ${isActive ? 'text-deep-saffron' : 'text-mystic-mint/55 group-hover:text-mystic-mint'}
                      `} 
                    />
                  </div>
                  
                  <span className={`
                    mt-4 font-mono text-xs font-bold tracking-wider uppercase text-center transition-colors duration-200
                    ${isActive ? 'text-deep-saffron' : 'text-mystic-mint/45 group-hover:text-mystic-mint/75'}
                  `}>
                    {step.title.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

        </div>

        {/* Mobile Pipeline Flow (Linear Step Indicators) */}
        <div className="md:hidden flex flex-col gap-3 mb-8">
          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;

            return (
              <button
                id={`mobile-junction-node-${step.id}`}
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                type="button"
                className={`
                  flex items-center gap-4 p-4 rounded-xl text-left border transition-all duration-200
                  ${isActive 
                    ? 'bg-oceanic-noir border-deep-saffron glow-saffron' 
                    : 'glass-panel border-mystic-mint/5'
                  }
                `}
              >
                <div className={`
                  p-2.5 rounded-lg border
                  ${isActive ? 'bg-deep-saffron/10 border-deep-saffron/30 text-deep-saffron' : 'bg-mystic-mint/5 border-mystic-mint/5 text-mystic-mint/40'}
                `}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[9px] font-mono text-mystic-mint/30 uppercase">{step.subtitle}</div>
                  <div className={`font-mono text-xs font-bold ${isActive ? 'text-deep-saffron' : 'text-mystic-mint'}`}>{step.title}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Telemetry Console for Active Node */}
        <div 
          id="pipeline-telemetry-console"
          className="w-full glass-panel rounded-2xl border border-mystic-mint/10 shadow-xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-oceanic-noir/65 border-b border-mystic-mint/5 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-deep-saffron animate-pulse" />
              <span className="font-mono text-xs text-mystic-mint/50 uppercase tracking-widest">Pipeline Inspector</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-mystic-mint/35">
              <Server className="w-3.5 h-3.5" />
              AWS-US-EAST.AETHER_SUITE
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 flex flex-col items-start text-left">
              <div className="text-xs font-mono text-deep-saffron mb-1.5 uppercase font-bold tracking-wider">
                {steps[activeStep - 1].subtitle}
              </div>
              <h3 className="text-xl sm:text-2xl font-mono font-bold text-mystic-mint mb-3">
                {steps[activeStep - 1].title}
              </h3>
              <p className="text-sm text-mystic-mint/75 leading-relaxed font-sans mb-6 max-w-2xl">
                {steps[activeStep - 1].description}
              </p>

              {/* Metadata Badges */}
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-mystic-mint/5 border border-mystic-mint/10">
                  <span className="text-[10px] font-mono text-mystic-mint/40 uppercase">Stack:</span>
                  <span className="text-xs font-mono font-bold text-mystic-mint">{steps[activeStep - 1].tech}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-mystic-mint/5 border border-mystic-mint/10">
                  <span className="text-[10px] font-mono text-mystic-mint/40 uppercase">Latency overhead:</span>
                  <span className="text-xs font-mono font-bold text-deep-saffron">&lt; 1.5ms</span>
                </div>
              </div>
            </div>

            {/* Simulated Live Console Log Feed */}
            <div className="lg:col-span-4 w-full h-44 bg-oceanic-noir/80 border border-mystic-mint/5 rounded-xl p-4 font-mono text-[11px] text-mystic-mint/50 overflow-y-auto flex flex-col gap-1.5 scrollbar-thin">
              <div className="text-deep-saffron flex items-center gap-1.5 font-bold">
                <Play className="w-2.5 h-2.5" />
                INITIATING INSPECTION ROUTINE...
              </div>
              <div>[01:49:03] AUTH: API key validated successfully.</div>
              <div>[01:49:03] ROUTER: Active stream detected on pipeline.</div>
              <div className="text-mystic-mint">[01:49:04] METRIC: {steps[activeStep - 1].title.toUpperCase()} online.</div>
              <div className="text-deep-saffron/75">[01:49:04] CORE: Processing block ID #a89f92-b4...</div>
              <div>[01:49:04] STATUS: OK. Accuracy standard achieved.</div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
