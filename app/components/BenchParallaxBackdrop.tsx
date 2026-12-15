'use client';

import { useEffect, useRef } from 'react';

interface BenchParallaxBackdropProps {
  leftModelSrc?: string;
  rightModelSrc?: string;
  /** Opacidade dos modelos na penumbra (0.35 a 0.85 recomendado) */
  modelsOpacity?: number;
  className?: string;
}

export function BenchParallaxBackdrop({
  leftModelSrc = '/ambient/modelo-sentada.webp',
  rightModelSrc = '/ambient/modelo-sentado.webp',
  modelsOpacity = 0.65,
  className = 'inset-0',
}: BenchParallaxBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLImageElement>(null);
  const rightRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let isVisible = true;
    let targetX = 0;
    let targetY = 0;
    let curLeftX = 0;
    let curLeftY = 0;
    let curRightX = 0;
    let curRightY = 0;

    const tick = () => {
      rafId = 0;
      if (!isVisible) return;

      const goalLeftX = targetX * 16;
      const goalLeftY = targetY * 10;

      const goalRightX = targetX * 22;
      const goalRightY = -targetY * 12;

      curLeftX += (goalLeftX - curLeftX) * 0.1;
      curLeftY += (goalLeftY - curLeftY) * 0.1;
      curRightX += (goalRightX - curRightX) * 0.09;
      curRightY += (goalRightY - curRightY) * 0.09;

      if (leftRef.current) {
        leftRef.current.style.transform = `translate3d(${curLeftX.toFixed(
          2
        )}px, ${curLeftY.toFixed(2)}px, 0)`;
      }
      if (rightRef.current) {
        rightRef.current.style.transform = `translate3d(${curRightX.toFixed(
          2
        )}px, ${curRightY.toFixed(2)}px, 0)`;
      }

      const stillMoving =
        Math.abs(goalLeftX - curLeftX) > 0.05 ||
        Math.abs(goalLeftY - curLeftY) > 0.05 ||
        Math.abs(goalRightX - curRightX) > 0.05 ||
        Math.abs(goalRightY - curRightY) > 0.05;

      if (stillMoving) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      scheduleTick();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          scheduleTick();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '120px' }
    );

    observer.observe(container);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute overflow-hidden select-none ${className}`}
    >
      {leftModelSrc && (
        <div
          className="hidden md:block absolute left-2 lg:left-8 bottom-0 h-[82%] w-[260px] lg:w-[320px]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to top, transparent 0%, #000 14%, #000 88%, transparent 100%)',
            maskImage:
              'linear-gradient(to top, transparent 0%, #000 14%, #000 88%, transparent 100%)',
          }}
        >
          <img
            ref={leftRef}
            src={leftModelSrc}
            alt=""
            decoding="async"
            style={{ opacity: modelsOpacity }}
            className="h-full w-full object-cover object-[50%_82%] grayscale brightness-[0.42] contrast-110 will-change-transform"
          />
        </div>
      )}

      {rightModelSrc && (
        <div
          className="hidden md:block absolute right-2 lg:right-8 bottom-0 h-[82%] w-[260px] lg:w-[320px]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to top, transparent 0%, #000 14%, #000 88%, transparent 100%)',
            maskImage:
              'linear-gradient(to top, transparent 0%, #000 14%, #000 88%, transparent 100%)',
          }}
        >
          <img
            ref={rightRef}
            src={rightModelSrc}
            alt=""
            decoding="async"
            style={{ opacity: modelsOpacity }}
            className="h-full w-full object-cover object-[50%_82%] grayscale brightness-[0.42] contrast-110 will-change-transform"
          />
        </div>
      )}
    </div>
  );
}