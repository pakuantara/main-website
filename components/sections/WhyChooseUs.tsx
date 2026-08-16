'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function WhyChooseUs() {
  const { t } = useI18n();

  return (
    <section className="border-b border-black/10 bg-black/[.015]">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] border-x border-black/10 sm:w-[calc(100%-24px)]">
        <Reveal className="border-b border-black/10 px-5 py-9 sm:px-6 sm:py-12">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('why.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('why.title')}
          </h2>
        </Reveal>
        <div className="reveal-stagger grid grid-cols-2 md:grid-cols-4
          [&>div:nth-child(odd)]:border-r [&>div:nth-child(odd)]:border-black/10
          [&>div:nth-child(-n+2)]:border-b [&>div:nth-child(-n+2)]:border-black/10
          md:[&>div:nth-child(-n+2)]:border-b-0
          md:[&>div:nth-child(-n+3)]:border-r md:[&>div:nth-child(-n+3)]:border-black/10">
          <Reveal className="p-6">
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-scaling" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('why.item1.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('why.item1.description')}
            </p>
          </Reveal>
          <Reveal className="p-6" delay={90}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-shieldcheck" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('why.item2.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('why.item2.description')}
            </p>
          </Reveal>
          <Reveal className="p-6" delay={180}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-messagesquare" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('why.item3.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('why.item3.description')}
            </p>
          </Reveal>
          <Reveal className="p-6" delay={270}>
            <svg aria-hidden="true" className="h-[22px] w-[22px] stroke-current stroke-[1.6] text-brand" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#i-lifebuoy" />
            </svg>
            <h3 className="mb-2 mt-3.5 text-sm font-bold">
              {t('why.item4.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('why.item4.description')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
