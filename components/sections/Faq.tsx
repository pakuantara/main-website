'use client';

import { useState } from 'react';
import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';
import type { TranslationKey } from '@/lib/i18n/dictionary';

const FAQ_KEYS: Array<{ q: TranslationKey; a: TranslationKey }> = [
  { q: 'faq.q1', a: 'faq.a1' },
  { q: 'faq.q2', a: 'faq.a2' },
  { q: 'faq.q3', a: 'faq.a3' },
  { q: 'faq.q4', a: 'faq.a4' },
  { q: 'faq.q5', a: 'faq.a5' },
  { q: 'faq.q6', a: 'faq.a6' },
  { q: 'faq.q7', a: 'faq.a7' },
];

export function Faq() {
  const { t } = useI18n();
  // Single-open accordion, matching the source page's behavior of closing
  // every other item whenever one is opened.
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="border-b border-black/10">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1160px] grid-cols-1 border-x border-black/10 sm:w-[calc(100%-24px)] lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="min-w-0 border-b border-black/10 px-5 py-8 sm:px-6 sm:py-12 lg:border-b-0 lg:border-r">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              &#x2318;
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('nav.faq')}
            </span>
          </div>
          <h2 className="mt-3.5 text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('faq.title')}
          </h2>
          <p className="mt-3.5 max-w-[60ch] text-sm leading-[1.8] text-black/62">
            {t('faq.description')}
          </p>
        </Reveal>
        <Reveal className="px-5 pb-10 pt-2 sm:px-6">
          <div className="divide-y divide-black/10 border-b border-black/10">
            {FAQ_KEYS.map(({ q, a }, index) => {
              const isOpen = openIndex === index;
              return (
                <div className="faq-item" key={q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="faq-q flex w-full items-center justify-between gap-4 bg-none py-5 px-1 text-left text-sm font-bold text-ink focus:outline-none focus:ring-2 focus:ring-brand rounded"
                  >
                    <span>{t(q)}</span>
                    <svg
                      aria-hidden="true"
                      className="faq-icon h-4 w-4 flex-none stroke-current stroke-[1.6] text-brand transition-transform duration-200"
                      style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                    >
                      <use href="#i-plus" />
                    </svg>
                  </button>
                  <div
                    className="faq-a overflow-hidden transition-[max-height] duration-300 ease-out"
                    style={{ maxHeight: isOpen ? '400px' : '0px' }}
                  >
                    <p className="mt-5 mx-1 mb-5 text-[12.5px] leading-[1.75] text-black/62">
                      {t(a)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
