'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/components/providers/I18nProvider';
import { MobilePanel } from '@/components/layout/MobilePanel';
import type { TranslationKey } from '@/lib/i18n/dictionary';

const NAV_LINKS: Array<{ href: string; key: TranslationKey }> = [
  { href: '#tentang', key: 'nav.about' },
  { href: '#layanan', key: 'nav.services' },
  { href: '#solusi', key: 'nav.solutions' },
  { href: '#keamanan', key: 'nav.security' },
  { href: '#proses', key: 'nav.process' },
  { href: '#faq', key: 'nav.faq' },
];

const DESKTOP_BREAKPOINT = 1024;

export function Header() {
  const { t, locale, toggleLocale } = useI18n();
  const [isLight, setIsLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Adaptive header color: switches to a light-on-dark variant while the
  // header sits on top of a section marked data-header-theme="dark".
  useEffect(() => {
    const header = document.getElementById('site-header');
    const darkSections = Array.from(document.querySelectorAll('[data-header-theme="dark"]'));
    if (!header || darkSections.length === 0) return;

    let ticking = false;

    function isOverDarkSection() {
      if (!header) return false;
      const probe = header.getBoundingClientRect().bottom - 1;
      return darkSections.some((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= probe && rect.bottom >= probe;
      });
    }

    function update() {
      setIsLight(isOverDarkSection());
      ticking = false;
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  // Close the mobile menu automatically when resizing past the desktop
  // breakpoint, matching the source page's behavior.
  useEffect(() => {
    let resizeTimer: ReturnType<typeof setTimeout>;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth > DESKTOP_BREAKPOINT) setMenuOpen(false);
      }, 40);
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isEN = locale === 'en';
  const inactiveColor = isLight ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.35)';

  return (
    <>
      <header
        id="site-header"
        className={`fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/92 backdrop-blur-[30px] ${
          isLight ? 'header--light' : ''
        }`}
      >
        <div className="mx-auto flex h-[68px] w-[calc(100%-28px)] max-w-[1180px] items-center justify-between gap-5">
          <a href="#top" className="group flex min-w-0 items-center gap-2.5 text-inherit no-underline" aria-label={t('nav.home_aria_label')}>
            <span aria-hidden="true" className="grid h-[30px] w-[30px] place-items-center border border-black/10 text-base leading-none text-ink transition-colors group-hover:border-brand group-hover:text-brand">
              &#x2318;
            </span>
            <span className="text-[11px] font-bold tracking-[.12em]">
              PAKUANTARA
              <small className="mt-0.5 block text-[10px] md:text-[9px] font-normal uppercase tracking-[.04em] text-black/60">
                {t('brand.tagline')}
              </small>
            </span>
          </a>
          <nav id="desktop-nav" className="hidden flex-1 items-center justify-center gap-6 lg:flex" aria-label={t('nav.aria_label')}>
            {NAV_LINKS.map(({ href, key }) => (
              <a
                key={href}
                href={href}
                className="nav-link text-[10px] font-semibold tracking-[.05em] text-black/65 no-underline transition-colors hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset"
              >
                {t(key)}
              </a>
            ))}
          </nav>
          <div className="flex flex-none items-center gap-2.5">
            <button
              id="language-switch"
              type="button"
              aria-pressed={isEN}
              onClick={toggleLocale}
              className="inline-flex h-[34px] min-w-[62px] items-center justify-center gap-1.5 border border-black/16 bg-transparent px-2.5 text-[10px] md:text-[9px] font-bold tracking-[.08em] text-ink transition-colors hover:border-brand hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand"
              aria-label={isEN ? t('language.switch_to_id') : t('language.switch_to_en')}
            >
              <span id="lang-id" style={{ color: isEN ? inactiveColor : '#0000db' }}>
                ID
              </span>
              <span aria-hidden="true" className="text-black/28">
                /
              </span>
              <span id="lang-en" style={{ color: isEN ? '#0000db' : inactiveColor }}>
                EN
              </span>
            </button>
            <button
              id="mobile-menu-button"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-panel"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-[34px] w-[34px] place-items-center border border-black/16 bg-transparent focus:outline-none focus:ring-2 focus:ring-brand lg:hidden"
              aria-label={menuOpen ? t('nav.menu_close') : t('nav.menu_open')}
            >
              <span className="block h-px w-[15px] bg-ink shadow-[0_-5px_0_#0a0a0a,0_5px_0_#0a0a0a]" />
            </button>
          </div>
        </div>
      </header>
      <MobilePanel open={menuOpen} onNavigate={() => setMenuOpen(false)} />
    </>
  );
}
