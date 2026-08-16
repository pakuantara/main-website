'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/components/providers/I18nProvider';

export function BackToTop() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const [isLight, setIsLight] = useState(false);

  // Show the button once the user has scrolled past roughly one viewport height.
  useEffect(() => {
    let ticking = false;
    function update() {
      setVisible(window.scrollY > window.innerHeight * 0.6);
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

  // Adapt color when the button overlaps a section marked data-header-theme="dark".
  useEffect(() => {
    const button = document.getElementById('back-to-top');
    const darkSections = Array.from(document.querySelectorAll('[data-header-theme="dark"]'));
    if (!button || darkSections.length === 0) return;

    let ticking = false;
    function isOverDarkSection() {
      if (!button) return false;
      const rect = button.getBoundingClientRect();
      const probeY = (rect.top + rect.bottom) / 2;
      const probeX = (rect.left + rect.right) / 2;
      return darkSections.some((section) => {
        const sectionRect = section.getBoundingClientRect();
        return (
          sectionRect.top <= probeY &&
          sectionRect.bottom >= probeY &&
          sectionRect.left <= probeX &&
          sectionRect.right >= probeX
        );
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

  return (
    <a
      href="#top"
      id="back-to-top"
      aria-label={t('nav.back_to_top')}
      className={`fixed bottom-5 right-5 z-40 grid h-[42px] w-[42px] place-items-center border border-black/16 bg-white/92 backdrop-blur-[30px] text-ink no-underline transition-all duration-300 ease-out hover:border-brand hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand motion-reduce:transition-none ${
        isLight ? 'backtotop--light' : ''
      } ${visible ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-2 opacity-0 pointer-events-none'}`}
    >
      <svg aria-hidden="true" className="h-4 w-4 -rotate-90 stroke-current stroke-[1.6]" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <use href="#i-arrow-right" />
      </svg>
    </a>
  );
}
