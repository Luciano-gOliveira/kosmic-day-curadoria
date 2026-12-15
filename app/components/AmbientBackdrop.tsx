'use client';

import { useEffect, useRef } from 'react';

interface AmbientBackdropProps {
  src: string;
  /** 'environment' para quadra/parede; 'cutout' para modelos em fundo preto (#000) */
  mode?: 'environment' | 'cutout';
  /** Posição do foco da máscara radial, ex: '78% 45%' */
  maskPosition?: string;
  /** Tamanho da mancha visível, ex: '60% 80%' */
  maskSize?: string;
  /** Opacidade final (0.10 a 0.25 recomendado para ficar sutil) */
  opacity?: number;
  /** Deslocamento em px ao mexer o mouse */
  mouseStrength?: number;
  /** Deslocamento em px ao rolar a página */
  scrollStrength?: number;
  /** Posicionamento da imagem dentro do box, ex: 'object-[50%_65%]' */
  objectPosition?: string;
  /** Classes extras de posicionamento/tamanho */
  className?: string;
}

export function AmbientBackdrop({
  src,
  mode = 'environment',
  maskPosition = '75% 45%',
  maskSize = '65% 85%',
  opacity = 0.16,
  mouseStrength = 10,
  scrollStrength = 16,
  objectPosition = 'object-center',
  className = 'inset-0',
}: AmbientBackdropProps) {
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
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollOffset = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = -nx * mouseStrength;
      targetY = -ny * mouseStrength;
    };

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const viewCenter = window.innerHeight / 2;
      const sectionCenter = rect.top + rect.height / 2;
      const progress = Math.max(
        -1,
        Math.min(1, (sectionCenter - viewCenter) / window.innerHeight)
      );
      scrollOffset = progress * scrollStrength;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      const baseScale = 1;
      img.style.transform = `translate3d(${currentX.toFixed(2)}px, ${(
        currentY + scrollOffset
      ).toFixed(2)}px, 0) scale(${baseScale})`;

      rafId = requestAnimationFrame(animate);
    };

    handleScroll();
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [mode, mouseStrength, scrollStrength]);

  const maskStyle =
    mode === 'environment'
      ? {
          WebkitMaskImage: `radial-gradient(ellipse ${maskSize} at ${maskPosition}, #000 0%, rgba(0,0,0,0.45) 58%, transparent 85%)`,
          maskImage: `radial-gradient(ellipse ${maskSize} at ${maskPosition}, #000 0%, rgba(0,0,0,0.45) 58%, transparent 85%)`,
        }
      : {
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 75% at 55% 48%, #000 0%, rgba(0,0,0,0.55) 62%, transparent 88%)',
          maskImage:
            'radial-gradient(ellipse 75% 75% at 55% 48%, #000 0%, rgba(0,0,0,0.55) 62%, transparent 88%)',
        };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={maskStyle}
      className={`pointer-events-none absolute overflow-hidden ${className} ${
        mode === 'cutout' ? 'mix-blend-lighten' : ''
      }`}
    >
      <img
        ref={imgRef}
        src={src}
        alt=""
        style={{ opacity }}
        className={`h-full w-full will-change-transform ${objectPosition} ${
          mode === 'environment'
            ? 'object-cover grayscale contrast-125'
            : 'object-contain grayscale contrast-110'
        }`}
      />
    </div>
  );
}