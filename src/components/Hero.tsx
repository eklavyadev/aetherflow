import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, CheckCircle2, Shield, Activity, Cpu } from 'lucide-react';
import ThreeGrid from './ThreeGrid';

export default function Hero() {
  const [metricValue, setMetricValue] = useState(1420);

  // Simple live-updating metric counter inside the dashboard to feel fully interactive and AI-native
  useEffect(() => {
    const interval = setInterval(() => {
      setMetricValue((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-32 pb-24 flex items-center overflow-hidden bg-transparent"
    >
      {/* Decorative Grid Overlay with fading mask */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-25 animate-pulse-slow"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(219, 232, 226, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(219, 232, 226, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 40%, transparent 100%)'
        }}
      />

      {/* Decorative Glowing Radial Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-deep-saffron/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-mystic-mint/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Text & Hero Copy */}
        <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
          
          {/* Badge */}
          <div 
            id="hero-badge"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel-light border border-mystic-mint/10 mb-6 text-xs font-mono text-mystic-mint tracking-wider uppercase shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-deep-saffron opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-deep-saffron"></span>
            </span>
            <Sparkles className="w-3.5 h-3.5 text-deep-saffron" />
            AI-Powered Workflow Engine
          </div>

          {/* Headline */}
          <h1 
            id="hero-headline"
            className="text-4xl sm:text-5xl lg:text-6xl font-mono font-bold tracking-tight text-mystic-mint leading-[1.1] mb-6"
          >
            Automate Data <br />
            Workflows using <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-deep-saffron via-deep-saffron to-mystic-mint glow-saffron">
              AI Agents
            </span>
          </h1>

          {/* Subparagraph */}
          <p 
            id="hero-subparagraph"
            className="text-base sm:text-lg text-mystic-mint/70 max-w-xl mb-8 leading-relaxed font-sans"
          >
            Incorporate structured extraction, real-time validations, LLM orchestration, and smart routing directly into your enterprise databases. Stop writing fragile pipelines—let AI process and deliver error-free files automatically.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 w-full sm:w-auto">
            <a
              id="hero-primary-cta"
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-deep-saffron text-oceanic-noir font-mono font-bold text-sm tracking-wide transition-all duration-200 hover:bg-deep-saffron/95 hover:translate-y-[-2px] active:translate-y-0 focus:ring-2 focus:ring-deep-saffron focus:ring-offset-2 focus:ring-offset-oceanic-noir shadow-lg shadow-deep-saffron/15"
            >
              Deploy Agent Free
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              id="hero-secondary-cta"
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg glass-panel text-mystic-mint font-mono text-sm tracking-wide transition-all duration-200 hover:bg-mystic-mint/10 hover:border-mystic-mint/20 hover:translate-y-[-2px] active:translate-y-0"
            >
              See Architecture
            </a>
          </div>

          {/* Micro stats banner */}
          <div className="flex items-center gap-6 mt-12 pt-8 border-t border-mystic-mint/5 w-full">
            <div>
              <div className="text-xl font-mono font-bold text-deep-saffron">99.98%</div>
              <div className="text-xs font-mono text-mystic-mint/40 uppercase tracking-wider">Accuracy</div>
            </div>
            <div className="h-8 w-px bg-mystic-mint/10" />
            <div>
              <div className="text-xl font-mono font-bold text-mystic-mint">&lt; 300ms</div>
              <div className="text-xs font-mono text-mystic-mint/40 uppercase tracking-wider">Avg Latency</div>
            </div>
            <div className="h-8 w-px bg-mystic-mint/10" />
            <div>
              <div className="text-xl font-mono font-bold text-mystic-mint">100M+</div>
              <div className="text-xs font-mono text-mystic-mint/40 uppercase tracking-wider">Rows Parsed</div>
            </div>
          </div>
        </div>

        {/* Right Column: Dashboard Illustration and Metric Cards */}
        <div className="lg:col-span-5 relative flex justify-center items-center z-10 w-full">
          
          {/* Three.js Background Grid */}
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <ThreeGrid />
          </div>

          {/* Main Glass Panel Stage */}
          <div 
            id="hero-dashboard-container"
            className="relative w-full max-w-md aspect-square glass-panel rounded-2xl p-6 glow-mint border border-mystic-mint/10 overflow-hidden shadow-2xl animate-float z-10"
          >
            {/* Visual Header representing an IDE or visual agent builder */}
            <div className="flex items-center justify-between border-b border-mystic-mint/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-deep-saffron/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-mystic-mint/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-mystic-mint/25" />
                <span className="text-[10px] font-mono text-mystic-mint/40 ml-2">AETHER_AGENT_V4_RUNNING</span>
              </div>
              <div className="px-2 py-0.5 rounded bg-mystic-mint/10 text-[9px] font-mono text-mystic-mint tracking-wider">
                ACTIVE
              </div>
            </div>

            {/* Simulated Animated Graph Container */}
            <div className="relative h-44 w-full bg-oceanic-noir/50 rounded-lg border border-mystic-mint/5 p-4 overflow-hidden mb-4">
              <div className="absolute top-2 left-3 flex justify-between w-full pr-6">
                <div>
                  <div className="text-[10px] font-mono text-mystic-mint/40 uppercase tracking-wider">Processed Datasets</div>
                  <div className="text-lg font-mono font-bold text-mystic-mint">{metricValue.toLocaleString()} rows/sec</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono text-mystic-mint/40 uppercase tracking-wider">Error Rate</div>
                  <div className="text-xs font-mono text-deep-saffron font-bold">0.02%</div>
                </div>
              </div>

              {/* Animated SVG Path for Real-time telemetry */}
              <svg className="absolute bottom-0 left-0 w-full h-24" viewBox="0 0 100 50" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF9932" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#172B36" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Background area under the path */}
                <path 
                  d="M0,50 L5,42 L15,45 L25,35 L35,38 L45,20 L55,25 L65,12 L75,18 L85,5 L100,2 L100,50 Z" 
                  fill="url(#chartGrad)" 
                  className="transition-all duration-300"
                />
                {/* Foreground moving path line */}
                <path 
                  d="M0,50 L5,42 L15,45 L25,35 L35,38 L45,20 L55,25 L65,12 L75,18 L85,5 L100,2" 
                  fill="none" 
                  stroke="#FF9932" 
                  strokeWidth="1.5"
                  strokeDasharray="100"
                  strokeDashoffset="0"
                  className="transition-all duration-300"
                />
                {/* Subtle horizontal grid markings */}
                <line x1="0" y1="15" x2="100" y2="15" stroke="rgba(217, 232, 226, 0.05)" strokeWidth="0.5" />
                <line x1="0" y1="30" x2="100" y2="30" stroke="rgba(217, 232, 226, 0.05)" strokeWidth="0.5" />
                <line x1="0" y1="45" x2="100" y2="45" stroke="rgba(217, 232, 226, 0.05)" strokeWidth="0.5" />
              </svg>
            </div>

            {/* Workflow steps micro-visualization */}
            <div className="grid grid-cols-3 gap-3">
              <div className="glass-panel-light p-3 rounded-lg border border-mystic-mint/5 flex flex-col justify-between h-20">
                <div className="flex items-center justify-between">
                  <span className="p-1 rounded bg-deep-saffron/10 text-deep-saffron">
                    <Cpu className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[9px] font-mono text-mystic-mint/30">STEP 01</span>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-mystic-mint/50">PARSE</div>
                  <div className="text-xs font-mono font-bold text-mystic-mint">99.98% OK</div>
                </div>
              </div>

              <div className="glass-panel-light p-3 rounded-lg border border-mystic-mint/5 flex flex-col justify-between h-20">
                <div className="flex items-center justify-between">
                  <span className="p-1 rounded bg-mystic-mint/10 text-mystic-mint">
                    <Activity className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[9px] font-mono text-mystic-mint/30">STEP 02</span>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-mystic-mint/50">CLASSIFY</div>
                  <div className="text-xs font-mono font-bold text-mystic-mint">Smart LLM</div>
                </div>
              </div>

              <div className="glass-panel-light p-3 rounded-lg border border-mystic-mint/5 flex flex-col justify-between h-20">
                <div className="flex items-center justify-between">
                  <span className="p-1 rounded bg-deep-saffron/10 text-deep-saffron">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[9px] font-mono text-mystic-mint/30">STEP 03</span>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-mystic-mint/50">DISPATCH</div>
                  <div className="text-xs font-mono font-bold text-mystic-mint">REST API</div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Metric Card 1 (Left Overlay) */}
          <div 
            id="hero-floating-card-left"
            className="absolute -left-12 bottom-12 hidden sm:flex items-center gap-3 glass-panel p-3.5 rounded-xl border border-mystic-mint/15 shadow-xl w-48 hover:scale-105 transition-transform duration-200 z-20"
          >
            <div className="w-8 h-8 rounded-lg bg-deep-saffron/10 flex items-center justify-center text-deep-saffron">
              <Shield className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="text-[9px] font-mono text-mystic-mint/40 uppercase tracking-widest">Compliance</div>
              <div className="text-xs font-mono font-bold text-mystic-mint">SOC-2 Type II Certified</div>
            </div>
          </div>

          {/* Floating Metric Card 2 (Right Overlay) */}
          <div 
            id="hero-floating-card-right"
            className="absolute -right-8 top-12 hidden sm:flex items-center gap-3 glass-panel p-3.5 rounded-xl border border-mystic-mint/15 shadow-xl w-52 hover:scale-105 transition-transform duration-200 z-20"
          >
            <div className="w-8 h-8 rounded-lg bg-mystic-mint/10 flex items-center justify-center text-mystic-mint animate-pulse">
              <Activity className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="text-[9px] font-mono text-mystic-mint/40 uppercase tracking-widest">Global Sync</div>
              <div className="text-xs font-mono font-bold text-mystic-mint">1.2ms Sync Loop</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
