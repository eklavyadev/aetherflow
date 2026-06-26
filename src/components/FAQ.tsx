import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: "How do AetherFlow AI Agents automate data pipelines?",
    answer: "Our agents monitor your input streams (S3 buckets, SFTP uploads, or Webhooks) and trigger on arrival. They analyze the file structure, parse raw text/tables using advanced language models, align the data to your destination schema, and deliver a sanitized payload to your target databases—all in under 300 milliseconds."
  },
  {
    id: 2,
    question: "Is my enterprise data encrypted and secure?",
    answer: "Security is built into our core architecture. AetherFlow is SOC-2 Type II certified. All data transactions are encrypted in transit via TLS 1.3 and at rest using AES-256 keys. We run isolated, sandboxed execution runtimes, and never use client data to train public models."
  },
  {
    id: 3,
    question: "What target databases and endpoints do you support?",
    answer: "We support direct transactional integrations with PostgreSQL, MySQL, MongoDB, AWS Aurora, Snowflake, Google BigQuery, and standard cloud storage. Additionally, our pipeline can execute dynamic REST webhooks or dispatch to Apache Kafka streams."
  },
  {
    id: 4,
    question: "Can I define custom validations and business schemas?",
    answer: "Yes, you have full control. You can enforce rigid structural schemas using TypeScript/JSON schemas, or write simple natural-language directives (e.g., 'flag any transaction where the state tax does not match the billing city ZIP'). Outliers are automatically routed to a quarantine dashboard for approval."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section 
      id="faq" 
      className="py-24 bg-oceanic-noir/70 relative overflow-hidden border-t border-mystic-mint/10 backdrop-blur-[2px]"
    >
      {/* Visual glowing highlight orb */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-deep-saffron/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light border border-mystic-mint/10 mb-4 text-[10px] font-mono text-deep-saffron tracking-wider uppercase">
            FAQS
          </div>
          <h2 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-mystic-mint mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-mystic-mint/60 max-w-xl mx-auto font-sans">
            Got questions about integrations, security guidelines, or rates? Explore quick technical answers below.
          </p>
        </div>

        {/* Accessible Accordion Feed */}
        <div 
          id="faq-accordion-list"
          className="flex flex-col gap-4 w-full text-left"
        >
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                id={`faq-item-${faq.id}`}
                key={faq.id}
                className={`
                  rounded-xl border transition-all duration-300 overflow-hidden
                  ${isOpen 
                    ? 'bg-oceanic-noir border-deep-saffron glow-saffron' 
                    : 'glass-panel border-mystic-mint/10 hover:border-mystic-mint/20'
                  }
                `}
              >
                {/* Accordion Trigger */}
                <button
                  id={`faq-trigger-${faq.id}`}
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-deep-saffron"
                >
                  <div className="flex items-center gap-4 pr-4">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 transition-colors duration-200 ${isOpen ? 'text-deep-saffron' : 'text-mystic-mint/40'}`} />
                    <span className={`font-mono text-sm sm:text-base font-bold transition-colors duration-200 ${isOpen ? 'text-deep-saffron' : 'text-mystic-mint'}`}>
                      {faq.question}
                    </span>
                  </div>
                  
                  <ChevronDown 
                    className={`
                      w-5 h-5 text-mystic-mint/40 transition-transform duration-300 flex-shrink-0
                      ${isOpen ? 'transform rotate-180 text-deep-saffron' : 'transform rotate-0'}
                    `} 
                  />
                </button>

                {/* Collapsible Content Panel */}
                <div
                  id={`faq-answer-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${faq.id}`}
                  className={`
                    transition-all duration-300 ease-in-out overflow-hidden
                    ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}
                  `}
                >
                  <div className="px-6 pb-6 pt-1 border-t border-mystic-mint/5">
                    <p className="text-sm sm:text-base text-mystic-mint/75 leading-relaxed font-sans">
                      {faq.answer}
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
