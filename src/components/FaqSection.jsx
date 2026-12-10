import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import Reveal from './Reveal';

export default function FaqSection() {
  const [openId, setOpenId] = useState(siteConfig.faqs[0]?.id || null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-cream-50 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-peach-500">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            FAQ
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-timber-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-timber-800/80">
            Quick answers to common questions about staying at Richard&apos;s
            Home Stay.
          </p>
        </Reveal>

        <div className="mt-12 space-y-4">
          {siteConfig.faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            return (
              <Reveal key={faq.id} delay={index * 50}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'border-peach-300 bg-white shadow-card'
                      : 'border-cream-200 bg-white/80 hover:border-cream-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none"
                  >
                    <span className="font-display text-base font-bold tracking-tight text-timber-900 sm:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-timber-800 text-cream-50'
                          : 'bg-cream-100 text-timber-800'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${faq.id}`}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-cream-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-timber-800/85 sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

