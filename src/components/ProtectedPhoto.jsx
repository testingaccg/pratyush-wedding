import { useEffect, useRef, useState } from 'react';

/**
 * Renders a private photograph onto a high-DPI <canvas> behind an invisible
 * interaction shield—removing any downloadable <img> from the DOM, blocking
 * right-click / mobile long-press "Save Image", drag-to-save, and embedding
 * a subtle S · P watermark into the rendered pixels.
 */
export default function ProtectedPhoto({
  src,
  alt = '',
  fit = 'cover', // 'cover' | 'contain'
  focusY = 0.5, // 0..1 vertical focal point for cover mode
  className = '',
  watermark = true,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const [loadedImg, setLoadedImg] = useState(null);

  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (!cancelled) setLoadedImg(img);
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas || !loadedImg) return;

    const draw = () => {
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const cw = Math.round(rect.width * dpr);
      const ch = Math.round(rect.height * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, cw, ch);

      const iw = loadedImg.naturalWidth || loadedImg.width;
      const ih = loadedImg.naturalHeight || loadedImg.height;
      if (!iw || !ih) return;

      const scale =
        fit === 'contain'
          ? Math.min(cw / iw, ch / ih)
          : Math.max(cw / iw, ch / ih);

      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = fit === 'contain' ? (ch - dh) / 2 : (ch - dh) * focusY;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(loadedImg, dx, dy, dw, dh);

      if (watermark) {
        ctx.save();
        const fontSize = Math.max(12, Math.round(Math.min(cw, ch) * 0.032));
        ctx.font = `600 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
        ctx.fillStyle = 'rgba(251, 246, 238, 0.16)';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'bottom';
        ctx.fillText('S · P', cw - fontSize * 0.7, ch - fontSize * 0.55);
        ctx.restore();
      }
    };

    draw();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
    ro?.observe(wrap);
    return () => ro?.disconnect();
  }, [loadedImg, fit, focusY, watermark]);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={alt}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className={`protected-media relative h-full w-full select-none overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none block h-full w-full select-none"
      />
      {/* Transparent shield intercepts long-press, drag, and right-click */}
      <div
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        className="protected-shield absolute inset-0 z-10"
      />
    </div>
  );
}
