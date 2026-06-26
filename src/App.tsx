/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Features from './components/Features';
import Architecture from './components/Architecture';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Metrics from './components/Metrics';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { Cpu } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Micro layout loader matching performance specifications (< 500ms, non-blocking TTI)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 350);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div 
        id="app-loader"
        className="fixed inset-0 z-50 bg-oceanic-noir flex flex-col items-center justify-center text-mystic-mint"
      >
        <div className="flex flex-col items-center gap-4 animate-pulse">
          <div className="w-12 h-12 rounded-xl bg-deep-saffron/10 border border-deep-saffron/30 flex items-center justify-center text-deep-saffron">
            <Cpu className="w-6 h-6 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
          <span className="font-mono text-sm font-bold tracking-widest uppercase">
            AETHER<span className="text-deep-saffron">FLOW</span>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div id="app-root" className="min-h-screen bg-oceanic-noir text-mystic-mint flex flex-col relative overflow-hidden">
      {/* Elegant Dark Background Patterns */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-20" 
        style={{
          backgroundImage: 'radial-gradient(#FF9932 0.5px, transparent 0.5px)', 
          backgroundSize: '24px 24px'
        }}
      />
      <div 
        className="absolute inset-0 z-0 pointer-events-none" 
        style={{
          background: 'radial-gradient(circle at 80% 20%, rgba(255, 153, 50, 0.08) 0%, transparent 40%), radial-gradient(circle at 20% 80%, rgba(217, 232, 226, 0.05) 0%, transparent 40%)'
        }}
      />

      {/* Premium Header/Navigation */}
      <Header />

      {/* Semantic Main Content Container */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Trusted By Infinite Marquee */}
        <TrustedBy />

        {/* 3. Feature Showcase (Bento on Desktop, Accordion on Mobile) */}
        <Features />

        {/* 4. Interactive Architecture/Pipeline Section */}
        <Architecture />

        {/* 5. Matrix-Driven Pricing Engine Section */}
        <Pricing />

        {/* 6. Customer Testimonials */}
        <Testimonials />

        {/* 7. Animated Metrics Counters */}
        <Metrics />

        {/* 8. Accessible FAQ Accordion */}
        <FAQ />

        {/* 9. Strong Converting Call-to-Action Section */}
        <CTA />
      </main>

      {/* 10. Semantic Footer */}
      <Footer />
    </div>
  );
}

