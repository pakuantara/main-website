'use client';

import { useEffect, useRef } from 'react';

const TEXTURE_URL =
  'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg';

/**
 * Renders a slowly-rotating ASCII/braille-dot globe onto a canvas, using a
 * greyscale specular Earth texture as a landmass mask. Ported 1:1 from the
 * source page's inline <script> (same config, same bayer-matrix dithering).
 * Respects prefers-reduced-motion by rendering a single static frame.
 *
 * Note: this fetches a texture from a third-party GitHub-hosted asset at
 * runtime (see next.config's CSP img-src and SECURITY.md / AUDIT.md for the
 * documented trade-off of depending on that external resource).
 */
export function AsciiGlobeCanvas() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const cfg = {
      targetFps: 20,
      rows: 40,
      rowsMobile: 25,
      zoom: 1.05,
      rotationSpeed: 0.025,
      fontAspect: 0.6,
      lineHeight: 9,
      continentIntensity: 1,
      oceanIntensity: 0.22,
      continentColor: '#ffffff',
      oceanColor: 'rgba(255,255,255,.65)',
      textureUrl: TEXTURE_URL,
    };

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const isMobile =
      (window.matchMedia?.('(max-width:768px)').matches ?? false) || /Mobi|Android/i.test(navigator.userAgent);

    const rows = isMobile ? cfg.rowsMobile : cfg.rows;
    const cols = Math.round(rows / cfg.fontAspect);
    const W = cols * 2;
    const H = rows * 4;
    const frameDelay = 1000 / cfg.targetFps;

    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const dotBits = [1, 8, 2, 16, 4, 32, 64, 128];
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

    const out = document.createElement('canvas');
    host.appendChild(out);

    let rafId = 0;
    let cancelled = false;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = cfg.textureUrl;

    img.onload = () => {
      if (cancelled) return;

      const src = document.createElement('canvas');
      const sctx = src.getContext('2d', { willReadFrequently: true });
      if (!sctx) return;
      src.width = img.width;
      src.height = img.height;
      sctx.drawImage(img, 0, 0);

      const px = sctx.getImageData(0, 0, src.width, src.height).data;
      const outCtx = out.getContext('2d');
      if (!outCtx) return;

      const charWidth = (rows * cfg.lineHeight) / cols;
      out.width = cols * charWidth;
      out.height = rows * cfg.lineHeight;
      out.style.display = 'block';
      out.style.maxWidth = 'none';
      out.style.borderRadius = '50%';

      outCtx.font = '10px monospace';
      outCtx.textAlign = 'center';
      outCtx.textBaseline = 'middle';

      let rot = 0;
      let last = 0;
      let first = true;

      function sample(u: number, v: number) {
        const x = clamp(Math.floor(u * src.width), 0, src.width - 1);
        const y = clamp(Math.floor(v * src.height), 0, src.height - 1);
        // Always in-bounds: x/y are clamped above to valid pixel coordinates.
        return px[(y * src.width + x) * 4]! / 255;
      }

      function render() {
        if (!outCtx) return;
        outCtx.clearRect(0, 0, out.width, out.height);

        for (let r = 0; r < rows; r++) {
          const rowChars: string[] = new Array(cols).fill('\u2800');
          const rowLand: boolean[] = new Array(cols).fill(false);
          const rowHasSphere: boolean[] = new Array(cols).fill(false);

          for (let c = 0; c < cols; c++) {
            let code = 10240;
            let landScore = 0;
            let touchesSphere = false;

            for (let dy = 0; dy < 4; dy++) {
              for (let dx = 0; dx < 2; dx++) {
                const bit = dy * 2 + dx;
                const x = c * 2 + dx;
                const y = r * 4 + dy;

                const nx = ((x / (W - 1)) * 2 - 1) * cfg.zoom;
                const ny = -(((y / (H - 1)) * 2 - 1) * cfg.zoom);
                const d2 = nx * nx + ny * ny;

                if (d2 > 1) continue;

                touchesSphere = true;

                const nz = Math.sqrt(1 - d2);
                let u = (Math.atan2(nx, nz) + rot) / (Math.PI * 2);
                u -= Math.floor(u);
                const v = 0.5 - Math.asin(ny) / Math.PI;

                const bright = sample(u, v);
                const land = Math.max(0, Math.min(1, 2.5 - bright * 5)) * cfg.continentIntensity;
                // bayer is a fixed 4x4 (16-entry) matrix; (y%4)*4+(x%4) is
                // always in [0,15], so this index is always defined.
                const threshold = bayer[(y % 4) * 4 + (x % 4)]! / 16;

                if (land + bright * cfg.oceanIntensity > threshold) {
                  // dotBits has exactly 8 entries; bit = dy*2+dx is always in [0,7].
                  code |= dotBits[bit]!;
                }

                landScore += land;
              }
            }

            rowChars[c] = String.fromCharCode(code);
            rowLand[c] = landScore > 0;
            rowHasSphere[c] = touchesSphere;
          }

          // c-1/c+1 are always within [0, cols-1] because this loop runs
          // over the interior (c from 1 to cols-2).
          for (let c = 1; c < cols - 1; c++) {
            if (!rowLand[c] && rowLand[c - 1] && rowLand[c + 1]) rowLand[c] = true;
            if (rowLand[c] && !rowLand[c - 1] && !rowLand[c + 1]) rowLand[c] = false;
          }

          for (let c = 0; c < cols; c++) {
            if (!rowHasSphere[c]) continue;
            outCtx.fillStyle = rowLand[c] ? cfg.continentColor : cfg.oceanColor;
            // rowChars[c] is always set above (rows/cols are the fixed loop
            // bounds that built this array), so it is never undefined here.
            outCtx.fillText(rowChars[c]!, c * charWidth + charWidth / 2, r * cfg.lineHeight + cfg.lineHeight / 2);
          }
        }

        if (first) first = false;
        if (!reducedMotion) rot += cfg.rotationSpeed;
      }

      function loop(t: number) {
        if (cancelled) return;
        rafId = requestAnimationFrame(loop);
        if (reducedMotion) {
          if (first) render();
          return;
        }
        if (t - last >= frameDelay) {
          last = t;
          render();
        }
      }

      render();
      rafId = requestAnimationFrame(loop);
    };

    img.onerror = () => {
      host.setAttribute('data-globe-error', 'true');
    };

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (out.parentElement === host) host.removeChild(out);
    };
  }, []);

  return <div ref={hostRef} className="cta-ascii-globe-host" />;
}
