'use client';

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  /** Element type to render. Defaults to 'div'. */
  as?: ElementType;
  /** Extra classes beyond the reveal/transition boilerplate this component owns. */
  className?: string;
  /** Stagger delay in ms, applied via the `transition-delay` inline style. */
  delay?: number;
}

/**
 * Fades and slides an element into view the first time it enters the
 * viewport, using an IntersectionObserver attached via a ref callback.
 *
 * This replaces an earlier design that queried `.reveal` elements globally
 * from a single root-level controller and mutated their classList/style
 * directly. That approach raced with React's (Suspense-aware, potentially
 * out-of-order) hydration: a global `document.querySelectorAll` effect
 * could touch an element's DOM node before React had actually hydrated
 * that specific subtree, so React would later detect the DOM had already
 * changed out from under it and log a hydration mismatch.
 *
 * A ref callback is only ever invoked by React for a node it has already
 * committed/hydrated, and "revealed" is real React state driving the
 * className/style through the normal render path -- so there is no
 * out-of-band DOM mutation for React to ever find mismatched.
 */
export function Reveal({ children, as: Tag = 'div', className = '', delay }: RevealProps) {
  const [revealed, setRevealed] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    return () => observerRef.current?.disconnect();
  }, []);

  function setRef(node: HTMLElement | null) {
    observerRef.current?.disconnect();
    observerRef.current = null;
    if (!node) return;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(node);
    observerRef.current = observer;
  }

  const classes = [
    'reveal',
    'transition-all duration-700 ease-out motion-reduce:transition-none',
    revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={setRef} className={classes} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}
