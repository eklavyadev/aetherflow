import { useState, useRef, useEffect } from 'react';
import { usePricing } from '../context/PricingContext';
import { Currency } from '../types';
import { ChevronDown, Globe } from 'lucide-react';

export default function CurrencySwitcher() {
  const { currency, setCurrency } = usePricing();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currencies: { code: Currency; name: string }[] = [
    { code: 'USD', name: 'USD ($)' },
    { code: 'INR', name: 'INR (₹)' },
    { code: 'EUR', name: 'EUR (€)' },
  ];

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <div>
        <button
          id="currency-switcher-button"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="true"
          aria-expanded={isOpen}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg glass-panel text-xs font-mono font-bold tracking-wider text-mystic-mint hover:bg-mystic-mint/10 transition-colors duration-200"
        >
          <Globe className="w-3.5 h-3.5 text-deep-saffron" />
          <span>CURRENCY: {currency}</span>
          <ChevronDown className={`w-3.5 h-3.5 text-mystic-mint/50 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
        </button>
      </div>

      {isOpen && (
        <div
          id="currency-dropdown-menu"
          className="absolute right-0 mt-2 w-40 rounded-lg glass-panel shadow-2xl z-50 overflow-hidden border border-mystic-mint/15 focus:outline-none"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="currency-switcher-button"
        >
          <div className="py-1">
            {currencies.map((curr) => (
              <button
                id={`currency-option-${curr.code}`}
                key={curr.code}
                type="button"
                onClick={() => {
                  setCurrency(curr.code);
                  setIsOpen(false);
                }}
                className={`
                  w-full px-4 py-2.5 text-left text-xs font-mono tracking-wider transition-colors duration-150 block
                  ${currency === curr.code 
                    ? 'bg-deep-saffron text-oceanic-noir font-bold' 
                    : 'text-mystic-mint/75 hover:bg-mystic-mint/10 hover:text-mystic-mint'
                  }
                `}
                role="menuitem"
              >
                {curr.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
