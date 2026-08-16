'use client';

import { useEffect, useRef } from 'react';

/**
 * Draws small glowing pulses (#0000db) that travel along the hero's 72px
 * background grid lines, then jump to a new random grid segment. Ported
 * 1:1 from the source page's inline <script> for the same canvas element,
 * respecting prefers-reduced-motion exactly as the original did.
 */
export function GridElectricCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const wrap = canvas.parentElement;
    if (!wrap) return;

    const CELL = 72; // matches bg-[length:72px_72px] on the grid layer
    const RGB = '0, 0, 219'; // #0000db
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let rafId = 0;

    interface Segment {
      x1: number;
      y1: number;
      x2: number;
      y2: number;
    }
    interface Pulse {
      seg: Segment;
      t: number;
      speed: number;
      len: number;
    }

    function resize() {
      if (!wrap || !canvas || !ctx) return;
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.max(1, Math.round(width / CELL));
      rows = Math.max(1, Math.round(height / CELL));
    }

    function randomSegment(): Segment {
      if (Math.random() < 0.5) {
        const row = Math.floor(Math.random() * (rows + 1));
        const col = Math.floor(Math.random() * cols);
        return { x1: col * CELL, y1: row * CELL, x2: (col + 1) * CELL, y2: row * CELL };
      }
      const col2 = Math.floor(Math.random() * (cols + 1));
      const row2 = Math.floor(Math.random() * rows);
      return { x1: col2 * CELL, y1: row2 * CELL, x2: col2 * CELL, y2: (row2 + 1) * CELL };
    }

    function makePulse(): Pulse {
      return {
        seg: randomSegment(),
        t: 0,
        speed: 0.006 + Math.random() * 0.007,
        len: 0.16 + Math.random() * 0.12,
      };
    }

    const PULSE_COUNT = 4;
    const pulses: Pulse[] = [];
    for (let i = 0; i < PULSE_COUNT; i++) {
      const pulse = makePulse();
      pulse.t = Math.random();
      pulses.push(pulse);
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        if (!p) continue;
        p.t += p.speed;
        if (p.t > 1 + p.len) {
          pulses[i] = makePulse();
          continue;
        }

        const seg = p.seg;
        const tHead = Math.min(p.t, 1);
        const tTail = Math.max(p.t - p.len, 0);
        const hx = seg.x1 + (seg.x2 - seg.x1) * tHead;
        const hy = seg.y1 + (seg.y2 - seg.y1) * tHead;
        const tx = seg.x1 + (seg.x2 - seg.x1) * tTail;
        const ty = seg.y1 + (seg.y2 - seg.y1) * tTail;

        const grad = ctx.createLinearGradient(tx, ty, hx, hy);
        grad.addColorStop(0, `rgba(${RGB}, 0)`);
        grad.addColorStop(1, `rgba(${RGB}, .5)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();

        ctx.beginPath();
        ctx.fillStyle = `rgba(${RGB}, .55)`;
        ctx.shadowColor = `rgba(${RGB}, .6)`;
        ctx.shadowBlur = 5;
        ctx.arc(hx, hy, 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      rafId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      id="grid-electric-canvas"
      className="pointer-events-none absolute inset-0 opacity-80 [-webkit-mask-image:radial-gradient(circle_at_76%_46%,black_0%,rgba(0,0,0,.65)_35%,transparent_76%)] [mask-image:radial-gradient(circle_at_76%_46%,black_0%,rgba(0,0,0,.65)_35%,transparent_76%)]"
    />
  );
}
