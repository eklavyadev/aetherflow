import { useState, useEffect } from 'react';
import { Menu, X, Cpu, ArrowRight } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  // Navigation Links with matching section IDs
  const navLinks = [
    { name: 'Features', href: '#features', id: 'features' },
    { name: 'Pipeline', href: '#architecture', id: 'architecture' },
    { name: 'Pricing', href: '#pricing', id: 'pricing' },
    { name: 'Success', href: '#testimonials', id: 'testimonials' },
    { name: 'FAQ', href: '#faq', id: 'faq' },
  ];

  // Dynamic Scroll Listener
  useEffect(() => {
    const handleScroll = () => {
      // Toggle scrolled header style
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Calculate scroll progress bar percentage
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(progress, 100));

      // Active Section detection based on scroll position
      let currentSection = 'hero';
      const scrollOffset = 120; // threshold offset for precision matching
      
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Check if top of section is inside viewport threshold
          if (rect.top - scrollOffset <= 0) {
            currentSection = link.id;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger immediately on mount to set initial active section
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth Scroll Handler
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      setIsOpen(false); // Close mobile panel
      
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      setActiveSection(id);
    }
  };

  return (
    <header
      id="main-header"
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${isScrolled 
          ? 'bg-oceanic-noir/85 backdrop-blur-md border-b border-mystic-mint/10 py-4' 
          : 'bg-transparent py-6'
        }
      `}
    >
      {/* Scroll Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-deep-saffron to-mystic-mint transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Typographic Logo */}
        <a 
          id="header-logo"
          href="#hero" 
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setActiveSection('hero');
          }}
          className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-deep-saffron rounded-lg"
        >
          <div className="w-8 h-8 rounded-lg bg-deep-saffron/10 border border-deep-saffron/35 flex items-center justify-center text-deep-saffron group-hover:scale-105 transition-transform duration-200">
            <Cpu className="w-4.5 h-4.5" />
          </div>
          <span className="font-mono text-base font-bold tracking-widest text-mystic-mint uppercase">
            AETHER<span className="text-deep-saffron">FLOW</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav 
          id="desktop-nav"
          className="hidden md:flex items-center gap-2 lg:gap-4"
          aria-label="Desktop Navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                id={`nav-link-${link.name.toLowerCase()}`}
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.id)}
                className={`
                  font-mono text-[11px] font-bold tracking-wider uppercase px-3.5 py-2 rounded-lg transition-all duration-200 relative
                  ${isActive 
                    ? 'text-deep-saffron bg-deep-saffron/10 border border-deep-saffron/20' 
                    : 'text-mystic-mint/65 hover:text-deep-saffron hover:bg-mystic-mint/5 border border-transparent'
                  }
                `}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <a
            id="header-cta-button"
            href="#pricing"
            onClick={(e) => handleScrollTo(e, 'pricing')}
            className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-lg bg-deep-saffron text-oceanic-noir font-mono font-bold text-xs tracking-wider uppercase transition-all duration-200 hover:bg-deep-saffron/90 hover:translate-y-[-1px] active:translate-y-0"
          >
            Start Free
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <button
          id="mobile-menu-toggle"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-mystic-mint/80 hover:bg-mystic-mint/10 focus:outline-none"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-panel"
          aria-label="Toggle main menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <nav
          id="mobile-nav-panel"
          className="md:hidden bg-oceanic-noir/95 backdrop-blur-lg border-b border-mystic-mint/10 px-4 pt-4 pb-6 absolute top-full left-0 right-0 flex flex-col gap-2 shadow-2xl"
          aria-label="Mobile Navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                id={`mobile-nav-link-${link.name.toLowerCase()}`}
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.id)}
                className={`
                  font-mono text-xs font-bold tracking-widest uppercase py-3.5 px-4 rounded-lg transition-all duration-150
                  ${isActive 
                    ? 'text-deep-saffron bg-deep-saffron/10 font-bold border-l-2 border-deep-saffron' 
                    : 'text-mystic-mint/75 hover:text-deep-saffron hover:bg-mystic-mint/5 border-l-2 border-transparent'
                  }
                `}
              >
                {link.name}
              </a>
            );
          })}
          <a
            id="mobile-header-cta"
            href="#pricing"
            onClick={(e) => handleScrollTo(e, 'pricing')}
            className="w-full text-center py-3.5 rounded-lg bg-deep-saffron text-oceanic-noir font-mono font-bold text-xs uppercase tracking-wider mt-2 hover:bg-deep-saffron/90 transition-colors"
          >
            Get Started Free
          </a>
        </nav>
      )}
    </header>
  );
}
