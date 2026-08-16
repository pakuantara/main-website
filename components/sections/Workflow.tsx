'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function Workflow() {
  const { t } = useI18n();

  return (
    <section id="proses" className="border-b border-black/10 bg-black/[.015]">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1160px] grid-cols-1 border-x border-black/10 sm:w-[calc(100%-24px)] lg:grid-cols-[.72fr_1.28fr]">
        <Reveal className="min-w-0 border-b border-black/10 px-5 py-8 sm:px-6 sm:py-12 lg:border-b-0 lg:border-r">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('workflow.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 text-[clamp(2rem,3.4vw,2.8rem)] font-bold leading-[1.1] tracking-[-.03em]">
            {t('workflow.title')}
          </h2>
          <p className="mt-3.5 max-w-[60ch] text-sm leading-[1.8] text-black/62">
            {t('workflow.description')}
          </p>
        </Reveal>
        <div className="reveal-stagger divide-y divide-black/10">
          <Reveal className="grid grid-cols-[52px_1fr] gap-4.5 p-6">
            <span className="text-[9px] text-brand">
              01
            </span>
            <div>
              <h3 className="text-[19px] font-bold">
                {t('workflow.step1.title')}
              </h3>
              <p className="mt-2 text-xs leading-[1.7] text-black/62">
                {t('workflow.step1.description')}
              </p>
            </div>
          </Reveal>
          <Reveal className="grid grid-cols-[52px_1fr] gap-4.5 p-6" delay={90}>
            <span className="text-[9px] text-brand">
              02
            </span>
            <div>
              <h3 className="text-[19px] font-bold">
                {t('workflow.step2.title')}
              </h3>
              <p className="mt-2 text-xs leading-[1.7] text-black/62">
                {t('workflow.step2.description')}
              </p>
            </div>
          </Reveal>
          <Reveal className="grid grid-cols-[52px_1fr] gap-4.5 p-6" delay={180}>
            <span className="text-[9px] text-brand">
              03
            </span>
            <div>
              <h3 className="text-[19px] font-bold">
                {t('workflow.step3.title')}
              </h3>
              <p className="mt-2 text-xs leading-[1.7] text-black/62">
                {t('workflow.step3.description')}
              </p>
            </div>
          </Reveal>
          <Reveal className="grid grid-cols-[52px_1fr] gap-4.5 p-6" delay={270}>
            <span className="text-[9px] text-brand">
              04
            </span>
            <div>
              <h3 className="text-[19px] font-bold">
                {t('workflow.step4.title')}
              </h3>
              <p className="mt-2 text-xs leading-[1.7] text-black/62">
                {t('workflow.step4.description')}
              </p>
            </div>
          </Reveal>
          <Reveal className="grid grid-cols-[52px_1fr] gap-4.5 p-6" delay={360}>
            <span className="text-[9px] text-brand">
              05
            </span>
            <div>
              <h3 className="text-[19px] font-bold">
                {t('workflow.step5.title')}
              </h3>
              <p className="mt-2 text-xs leading-[1.7] text-black/62">
                {t('workflow.step5.description')}
              </p>
            </div>
          </Reveal>
          <Reveal className="grid grid-cols-[52px_1fr] gap-4.5 p-6" delay={450}>
            <span className="text-[9px] text-brand">
              06
            </span>
            <div>
              <h3 className="text-[19px] font-bold">
                {t('workflow.step6.title')}
              </h3>
              <p className="mt-2 text-xs leading-[1.7] text-black/62">
                {t('workflow.step6.description')}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
