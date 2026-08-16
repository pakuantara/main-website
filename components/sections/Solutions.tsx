'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function Solutions() {
  const { t } = useI18n();

  return (
    <section id="solusi" className="border-b border-black/10 bg-black/[.015]">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] sm:w-[calc(100%-24px)] border-x border-black/10">
        <Reveal className="border-b border-black/10 px-5 py-9 sm:px-6 sm:py-12">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('solutions.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 max-w-[720px] text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('solutions.title')}
          </h2>
          <p className="mt-3.5 max-w-[60ch] text-sm leading-[1.8] text-black/62">
            {t('solutions.description')}
          </p>
        </Reveal>
        <div className="reveal-stagger grid grid-cols-2 md:grid-cols-3
          [&>div:nth-child(1)]:border-r [&>div:nth-child(1)]:border-b [&>div:nth-child(1)]:border-black/10
          [&>div:nth-child(2)]:border-b [&>div:nth-child(2)]:border-black/10 md:[&>div:nth-child(2)]:border-r
          [&>div:nth-child(3)]:border-r [&>div:nth-child(3)]:border-b [&>div:nth-child(3)]:border-black/10 md:[&>div:nth-child(3)]:border-r-0
          [&>div:nth-child(4)]:border-b [&>div:nth-child(4)]:border-black/10 md:[&>div:nth-child(4)]:border-r md:[&>div:nth-child(4)]:border-b-0
          [&>div:nth-child(5)]:border-r [&>div:nth-child(5)]:border-black/10">
          <Reveal className="min-h-[210px] p-6">
            <span className="text-[9px] text-brand">
              01
            </span>
            <h3 className="mb-2 mt-3.5 text-base font-bold">
              {t('solutions.dashboard.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('solutions.dashboard.description')}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                Monitoring
              </span>
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                Reporting
              </span>
            </div>
          </Reveal>
          <Reveal className="min-h-[210px] p-6" delay={90}>
            <span className="text-[9px] text-brand">
              02
            </span>
            <h3 className="mb-2 mt-3.5 text-base font-bold">
              {t('solutions.management.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('solutions.management.description')}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                Internal
              </span>
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                Workflow
              </span>
            </div>
          </Reveal>
          <Reveal className="min-h-[210px] p-6" delay={180}>
            <span className="text-[9px] text-brand">
              03
            </span>
            <h3 className="mb-2 mt-3.5 text-base font-bold">
              {t('solutions.portal.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('solutions.portal.description')}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                Portal
              </span>
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                Self
                    Service
              </span>
            </div>
          </Reveal>
          <Reveal className="min-h-[210px] p-6" delay={270}>
            <span className="text-[9px] text-brand">
              04
            </span>
            <h3 className="mb-2 mt-3.5 text-base font-bold">
              {t('solutions.saas.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('solutions.saas.description')}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                SaaS
              </span>
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                Subscription
              </span>
            </div>
          </Reveal>
          <Reveal className="min-h-[210px] p-6" delay={360}>
            <span className="text-[9px] text-brand">
              05
            </span>
            <h3 className="mb-2 mt-3.5 text-base font-bold">
              {t('solutions.api.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('solutions.api.description')}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                API
              </span>
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                Integration
              </span>
            </div>
          </Reveal>
          <Reveal className="min-h-[210px] p-6" delay={450}>
            <span className="text-[9px] text-brand">
              06
            </span>
            <h3 className="mb-2 mt-3.5 text-base font-bold">
              {t('solutions.automation.title')}
            </h3>
            <p className="text-xs leading-[1.7] text-black/62">
              {t('solutions.automation.description')}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                Automation
              </span>
              <span className="border border-black/10 px-2 py-1 text-[10px] md:text-[8px] uppercase text-black/65">
                Workflow
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
