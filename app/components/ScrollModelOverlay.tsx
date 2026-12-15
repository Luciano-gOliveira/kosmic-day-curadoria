'use client';

import { useEffect, useRef } from 'react';

interface ScrollModelOverlayProps {
  src: string;
  alt?: string;
  scrollRange?: number;
  className?: string;
  imgClassName?: string;
}

export function ScrollModelOverlay({
  src,
  alt = '',
  scrollRange = 12,
  className = '',
  imgClassName = 'object-contain object-bottom',
}: ScrollModelOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updatePosition = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const sectionCenter = rect.top + rect.height / 2;
      const normalized = (sectionCenter - viewportHeight / 2) / viewportHeight;
      const clamped = Math.max(-1, Math.min(1, normalized));
      const offsetY = clamped * scrollRange;

      img.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updatePosition);
      }
    };

    updatePosition();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [scrollRange]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        decoding="async"
        className={`h-full w-full will-change-transform ${imgClassName}`}
      />
    </div>
  );
}