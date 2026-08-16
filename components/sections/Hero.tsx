'use client';

import { useI18n } from '@/components/providers/I18nProvider';
import { Reveal } from '@/components/ui/Reveal';
import { GridElectricCanvas } from '@/components/ui/GridElectricCanvas';

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="pt-[62px] bg-[linear-gradient(to_right,rgba(0,0,0,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,.045)_1px,transparent_1px)] bg-[length:72px_72px]">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1160px] border-x border-black/10 sm:w-[calc(100%-24px)]">
        <div className="relative min-h-[440px] overflow-hidden border-b border-black/10">
          <Reveal className="mb-3 relative z-10 flex min-h-[440px] max-w-[900px] flex-col justify-center px-6 py-9">
            <div className="flex-nowrap flex flex-row gap-1 my-3">
              <Reveal as="span" className="text-brand text-[9px] tracking-[.16em]">
                ⌘
              </Reveal>
              <Reveal as="span" className="section-eyebrow text-[9px] tracking-[.16em] text-black/65">
                {t('hero.eyebrow')}
              </Reveal>
            </div>
            <Reveal as="h1" className="hero-title max-w-[820px] text-balance text-[clamp(1.9rem,5.4vw,4.6rem)] font-bold leading-[1.1] drop-shadow-[0_2px_10px_rgba(255,255,255,0.8)]">
              {t('hero.title')}
            </Reveal>
            <Reveal as="p" className="hero-description mt-4 max-w-[570px] text-[15px] leading-[1.75] text-black/60 drop-shadow-[0_1px_7px_rgba(255,255,255,0.8)]">
              {t('hero.description')}
            </Reveal>
            <Reveal className="mt-5 flex flex-wrap gap-2.5">
              <a href="#kontak" className="inline-flex items-center gap-1.5 rounded-full border border-transparent bg-brand px-5 py-3 text-[10px] font-bold tracking-[.04em] text-white no-underline transition-colors hover:bg-[#2323f5] focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2">
                {t('hero.cta')}
              </a>
            </Reveal>
          </Reveal>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]
                  bg-gradient-to-b
                  from-white/[.78]
                  via-white/[.62]
                  via-[58%]
                  to-white/[.12]
                  md:bg-gradient-to-r
                  md:from-white/[.94]
                  md:via-white/[.72]
                  md:via-[48%]
                  md:to-transparent
                  backdrop-blur-[1px]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 animate-grid-drift motion-reduce:animate-none opacity-[.55] bg-[linear-gradient(to_right,rgba(0,0,0,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,.045)_1px,transparent_1px)] bg-[length:72px_72px] [-webkit-mask-image:radial-gradient(circle_at_76%_46%,black_0%,rgba(0,0,0,.65)_35%,transparent_76%)] [mask-image:radial-gradient(circle_at_76%_46%,black_0%,rgba(0,0,0,.65)_35%,transparent_76%)]" />
            <GridElectricCanvas />
            <div className="absolute left-[76%] top-[46%] aspect-square w-[min(48vw,620px)] min-w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/[.055]" />
            <div className="absolute left-[76%] top-[46%] aspect-square w-[min(35vw,450px)] min-w-[260px] animate-rotate-left motion-reduce:animate-none border border-brand/20" />
            <div className="absolute left-[76%] top-[46%] aspect-square w-[min(25vw,320px)] min-w-[190px] -translate-x-1/2 -translate-y-1/2 border border-black/[.08]" />
            <div className="absolute left-[46%] right-[6%] top-[46%] border-t border-black/[.055]" />
            <div className="absolute bottom-[7%] left-[76%] top-[12%] border-l border-black/[.055]" />
            <div className="absolute left-[76%] top-[46%] grid h-[88px] w-[88px] -translate-x-1/2 -translate-y-1/2 animate-rotate-right motion-reduce:animate-none place-items-center border border-brand/45 bg-white/50">
              <span className="text-[34px] text-black/70">
                ⌘
              </span>
            </div>
            <span className="absolute left-[95%] top-[31%] h-1.5 w-1.5 bg-black/35" />
            <span className="absolute left-[61%] top-[27%] h-1.5 w-1.5 bg-brand/80" />
            <span className="absolute left-[55%] top-[65%] h-1.5 w-1.5 bg-black/25" />
            <span className="absolute left-[16%] top-[18%] text-[7px] tracking-[.14em] text-black/55">
              PAKUANTARA /
              SYSTEM
            </span>
            <span className="absolute bottom-[18%] right-[8%] text-[7px] tracking-[.12em] text-black/55">
              WEB / DESKTOP /
              MOBILE
            </span>
            <div className="absolute inset-x-0 top-0 h-px animate-hero-scan motion-reduce:animate-none bg-[linear-gradient(90deg,transparent,rgba(0,0,219,.3),transparent)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
