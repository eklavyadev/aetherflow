import { Cpu, Github, Twitter, Linkedin, Shield } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026;

  const productLinks = [
    { name: 'Core Pipeline', href: '#features' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'Pricing Plans', href: '#pricing' },
    { name: 'Integration Guides', href: '#features' },
  ];

  const resourcesLinks = [
    { name: 'Documentation', href: '#features' },
    { name: 'API Reference', href: '#architecture' },
    { name: 'Security Whitepaper', href: '#hero' },
    { name: 'Status Monitor', href: '#hero' },
  ];

  const companyLinks = [
    { name: 'About Team', href: '#hero' },
    { name: 'Careers', href: '#hero' },
    { name: 'Legal / Terms', href: '#hero' },
    { name: 'Contact Sales', href: '#pricing' },
  ];

  return (
    <footer 
      id="main-footer" 
      className="bg-transparent border-t border-mystic-mint/10 pt-16 pb-12 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Left column: Brand/Mission */}
        <div className="md:col-span-5 flex flex-col items-start text-left">
          <a href="#hero" className="flex items-center gap-2.5 group mb-4">
            <div className="w-8 h-8 rounded-lg bg-deep-saffron/10 border border-deep-saffron/35 flex items-center justify-center text-deep-saffron">
              <Cpu className="w-4.5 h-4.5" />
            </div>
            <span className="font-mono text-base font-bold tracking-widest text-mystic-mint uppercase">
              AETHER<span className="text-deep-saffron">FLOW</span>
            </span>
          </a>
          <p className="text-sm text-mystic-mint/60 max-w-sm mb-6 leading-relaxed font-sans">
            AetherFlow is an autonomous AI-native data processing platform, enabling engineering organizations to run self-healing file parses and schema validations at scale.
          </p>
          
          {/* Social Icons row */}
          <div className="flex items-center gap-4">
            <a href="https://github.com/eklavyadev" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-mystic-mint/5 hover:bg-mystic-mint/10 text-mystic-mint/50 hover:text-deep-saffron transition-colors duration-150" aria-label="Eklavya Chandra Singh GitHub Profile">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://x.com/EklavyaChandra" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-mystic-mint/5 hover:bg-mystic-mint/10 text-mystic-mint/50 hover:text-deep-saffron transition-colors duration-150" aria-label="Eklavya Chandra Singh Twitter Account">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/eklavyadev/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-mystic-mint/5 hover:bg-mystic-mint/10 text-mystic-mint/50 hover:text-deep-saffron transition-colors duration-150" aria-label="Eklavya Chandra Singh LinkedIn Profile">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right columns: Grid of links */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          
          {/* Product list */}
          <div className="text-left">
            <h3 className="font-mono text-xs font-bold text-deep-saffron uppercase tracking-widest mb-4">
              Platform
            </h3>
            <ul className="flex flex-col gap-3">
              {productLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-xs text-mystic-mint/60 hover:text-mystic-mint transition-colors duration-150 font-sans">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources list */}
          <div className="text-left">
            <h3 className="font-mono text-xs font-bold text-deep-saffron uppercase tracking-widest mb-4">
              Resources
            </h3>
            <ul className="flex flex-col gap-3">
              {resourcesLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-xs text-mystic-mint/60 hover:text-mystic-mint transition-colors duration-150 font-sans">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company list */}
          <div className="text-left col-span-2 sm:col-span-1">
            <h3 className="font-mono text-xs font-bold text-deep-saffron uppercase tracking-widest mb-4">
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="text-xs text-mystic-mint/60 hover:text-mystic-mint transition-colors duration-150 font-sans">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* Footer Bottom copyright area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-mystic-mint/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[10px] text-mystic-mint/35">
          &copy; {currentYear} AETHERFLOW CORP. ALL RIGHTS RESERVED.
        </p>
        <div className="flex items-center gap-2.5 font-mono text-[10px] text-mystic-mint/35">
          <Shield className="w-4.5 h-4.5 text-deep-saffron/70" />
          SOC-2 TYPE II SECURED ENVIRONMENT
        </div>
      </div>
    </footer>
  );
}
