'use client';

import { useEffect, useState } from 'react';

export function PageLoader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    function hide() {
      setHidden(true);
      const timer = setTimeout(() => setRemoved(true), 500);
      return () => clearTimeout(timer);
    }
    if (document.readyState === 'complete') {
      hide();
      return;
    }
    window.addEventListener('load', hide);
    return () => window.removeEventListener('load', hide);
  }, []);

  if (removed) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-white transition-opacity duration-500 ease-out ${
        hidden ? 'opacity-0 pointer-events-none' : ''
      }`}
    >
      <span className="grid h-14 w-14 animate-spin place-items-center border border-black/10 text-2xl leading-none text-brand">
        &#x2318;
      </span>
    </div>
  );
}
