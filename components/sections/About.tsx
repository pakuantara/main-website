'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';

export function About() {
  const { t } = useI18n();

  return (
    <section id="tentang" className="border-b border-black/10">
      <div className="mx-auto grid w-[calc(100%-32px)] max-w-[1160px] grid-cols-1 border-x border-black/10 sm:w-[calc(100%-24px)] lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="min-w-0 border-b border-black/10 px-5 py-8 sm:px-6 sm:py-12 lg:border-b-0 lg:border-r">
          <div className="reveal-stagger border-t border-black/10">
            <Reveal className="flex flex-col gap-1 border-b border-black/10 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <span className="block text-[10px] md:text-[9px] font-semibold tracking-[.12em] text-black/62">
                {t('about.stat_founded_label')}
              </span>
              <span className="block text-[22px] font-bold leading-none tracking-[-.02em] sm:text-right">
                2026
              </span>
            </Reveal>
            <Reveal className="flex flex-col gap-1 border-b border-black/10 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4" delay={90}>
              <span className="block text-[10px] md:text-[9px] font-semibold tracking-[.12em] text-black/62">
                {t('about.stat_hq_label')}
              </span>
              <span className="block text-[15px] font-semibold leading-tight sm:text-right">
                Bandung, Indonesia
              </span>
            </Reveal>
            <Reveal className="flex flex-col gap-1 border-b border-black/10 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4" delay={180}>
              <span className="block text-[10px] md:text-[9px] font-semibold tracking-[.12em] text-black/62">
                {t('about.stat_platform_label')}
              </span>
              <span className="block text-[15px] font-semibold leading-tight sm:text-right">
                Web / Desktop / Mobile
              </span>
            </Reveal>
            <Reveal className="flex flex-col gap-1 border-b border-black/10 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4" delay={270}>
              <span className="block text-[10px] md:text-[9px] font-semibold tracking-[.12em] text-black/62">
                {t('about.stat_method_label')}
              </span>
              <span className="block text-[15px] font-semibold leading-tight sm:text-right">
                {t('about.stat_method_value')}
              </span>
            </Reveal>
            <Reveal className="flex flex-col gap-2 border-b border-black/10 py-5" delay={360}>
              <span className="block text-[10px] md:text-[9px] font-semibold tracking-[.12em] text-black/62">
                {t('about.stat_status_label')}
              </span>
              <span className="block text-[15px] font-bold leading-tight text-brand">
                {t('about.stat_status_value')}
              </span>
            </Reveal>
          </div>
        </Reveal>
        <Reveal className="relative z-10 min-w-0 px-5 py-8 sm:px-6 sm:py-12">
          <div className="flex-nowrap flex flex-row gap-1">
            <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
              ⌘
            </Reveal>
            <span className="section-eyebrow flex items-center gap-2 text-[9px] tracking-[.16em] text-black/65">
              {t('about.eyebrow')}
            </span>
          </div>
          <h2 className="mt-3.5 text-[clamp(1.9rem,3.3vw,2.7rem)] font-bold leading-[1.15] tracking-[-.03em]">
            {t('about.title')}
          </h2>
          <p className="mt-3.5 text-sm leading-[1.8] text-black/62">
            {t('about.description_1')}
          </p>
          <p className="mt-3.5 mb-7 text-sm leading-[1.8] text-black/62">
            {t('about.description_2')}
          </p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 [&>div]:border-black/10 [&>div:not(:last-child)]:border-b sm:[&>div:not(:last-child)]:border-b-0 sm:[&>div:nth-child(-n+2)]:border-b sm:[&>div:nth-child(odd)]:border-r">
            <div className="p-[22px]">
              <h3 className="mb-2 text-sm font-bold">
                {t('about.principle1.title')}
              </h3>
              <p className="text-xs leading-[1.7] text-black/62">
                {t('about.principle1.description')}
              </p>
            </div>
            <div className="p-[22px]">
              <h3 className="mb-2 text-sm font-bold">
                {t('about.principle2.title')}
              </h3>
              <p className="text-xs leading-[1.7] text-black/62">
                {t('about.principle2.description')}
              </p>
            </div>
            <div className="p-[22px]">
              <h3 className="mb-2 text-sm font-bold">
                {t('about.principle3.title')}
              </h3>
              <p className="text-xs leading-[1.7] text-black/62">
                {t('about.principle3.description')}
              </p>
            </div>
            <div className="p-[22px]">
              <h3 className="mb-2 text-sm font-bold">
                {t('about.principle4.title')}
              </h3>
              <p className="text-xs leading-[1.7] text-black/62">
                {t('about.principle4.description')}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
