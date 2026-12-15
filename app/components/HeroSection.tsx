'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const progress = Math.min(Math.max(scrollY / 420, 0), 1);

  // Parallax do fundo
  const bgY = progress * 55;
  const bgScale = 1.08 + progress * 0.04;

  // Movimento horizontal
  const leftPercent = -78 - progress * 30;
  const rightPercent = -22 + progress * 30;

  // Movimento vertical
  const leftY = progress * 30;
  const rightY = progress * 30;
  const centerLiftY = -(progress * 60);

  // Degradê inferior sobe junto conforme o scroll avança para cobrir o recorte inferior
  const bottomGradientLiftY = -(progress * 56);

  return (
    <section
      id="drops"
      className="relative scroll-mt-16 md:scroll-mt-20 h-screen min-h-[680px] max-h-[940px] w-full flex flex-col justify-between pt-20 md:pt-28 pb-4 sm:pb-3 overflow-hidden bg-[#0c0d0c]"
    >
      {/* Fundo da quadra em parallax */}
      <div
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${bgY}px, 0) scale(${bgScale})`,
        }}
      >
        <img
          src="/quadra-hero.webp"
          alt="Quadra Kosmic Day"
          className="w-full h-full object-cover object-center opacity-55 contrast-110"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(12,13,12,0.14) 0%, rgba(12,13,12,0.72) 72%, rgba(12,13,12,0.96) 100%)',
          }}
        />
      </div>

      {/* Degradê do topo (z-10: atrás dos títulos em z-20) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 z-10 bg-gradient-to-b from-[#0c0d0c] via-[#0c0d0c]/60 to-transparent" />

      {/* 1. Textos (z-20: na frente do degradê do topo e atrás dos modelos em z-30) */}
      <div className="relative z-20 text-center select-none px-4">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="font-[family-name:var(--font-mono)] text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.2em] sm:tracking-[0.26em] text-zinc-200/95 whitespace-nowrap mb-1"
        >
          CURADORIA STREETWEAR &amp; VINTAGE // 1 DE 1
        </motion.p>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="font-[family-name:var(--font-display)] text-6xl sm:text-8xl md:text-[8.4rem] uppercase tracking-[-0.02em] leading-[0.86] text-[#f4f3ee] drop-shadow-[0_10px_28px_rgba(0,0,0,0.9)]"
        >
          KOSMIC DAY
        </motion.h1>
      </div>

      {/* Trio maior (z-30: na frente do título z-20 e atrás do degradê/botões z-35/z-40) */}
      <div className="relative z-30 mx-auto w-full max-w-5xl h-[410px] sm:h-[470px] md:h-[510px] -mt-16 sm:-mt-20">
        {/* Coordenadas à esquerda */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.85, ease: EASE_OUT_EXPO }}
          className="hidden md:block absolute left-2 bottom-28 z-30 font-[family-name:var(--font-mono)] text-[9px] leading-tight text-zinc-300/75 uppercase tracking-wider"
        >
          <p>COORDINATES</p>
          <p>03° 06&apos; 53&quot; S</p>
          <p>60° 01&apos; 30&quot; W</p>
        </motion.div>

        {/* 3. Esquerda (entra depois do centro) */}
        <div
          style={{
            transform: `translate3d(${leftPercent}%, ${leftY}px, 0)`,
          }}
          className="pointer-events-none absolute left-1/2 bottom-0 h-[96%] w-auto max-w-none z-10 will-change-transform"
        >
          <motion.img
            src="/modelo-esquerda-hero.webp"
            alt="Modelo esquerda"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, x: 8 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.75, delay: 0.52, ease: EASE_OUT_EXPO }}
            className="h-full w-auto max-w-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"
          />
        </div>

        {/* 2. Centro (entra primeiro entre os modelos) */}
        <div
          style={{
            transform: `translate3d(-50%, ${centerLiftY}px, 0)`,
          }}
          className="pointer-events-none absolute left-1/2 bottom-0 h-[106%] w-auto max-w-none z-20 will-change-transform"
        >
          <motion.img
            src="/modelo-centro-hero.webp"
            alt="Modelo centro"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: EASE_OUT_EXPO }}
            className="h-full w-auto max-w-none drop-shadow-[0_18px_30px_rgba(0,0,0,0.92)]"
          />
        </div>

        {/* 4. Direita (entra por último) */}
        <div
          style={{
            transform: `translate3d(${rightPercent}%, ${rightY}px, 0)`,
          }}
          className="pointer-events-none absolute left-1/2 bottom-0 h-[96%] w-auto max-w-none z-10 will-change-transform"
        >
          <motion.img
            src="/modelo-direita-hero.webp"
            alt="Modelo direita"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, x: -8 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.75, delay: 0.72, ease: EASE_OUT_EXPO }}
            className="h-full w-auto max-w-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"
          />
        </div>
      </div>

      {/* Degradê inferior MOBILE (z-35: cobre a base dos modelos z-30) */}
      <div
        className="sm:hidden pointer-events-none absolute inset-x-0 -bottom-16 h-[27rem] z-[35] will-change-transform"
        style={{
          transform: `translate3d(0, ${bottomGradientLiftY}px, 0)`,
          background:
            'linear-gradient(to top, #0c0d0c 0%, #0c0d0c 52%, rgba(12,13,12,0.95) 68%, rgba(12,13,12,0.45) 88%, transparent 100%)',
        }}
      />

      {/* Degradê inferior DESKTOP / TABLET (z-35: cobre a base dos modelos z-30) */}
      <div
        className="hidden sm:block pointer-events-none absolute inset-x-0 -bottom-16 h-96 z-[35] will-change-transform"
        style={{
          transform: `translate3d(0, ${bottomGradientLiftY}px, 0)`,
          background:
            'linear-gradient(to top, #0c0d0c 0%, #0c0d0c 42%, rgba(12,13,12,0.92) 54%, rgba(12,13,12,0.45) 84%, transparent 100%)',
        }}
      />

      {/* Badges e botões sempre nítidos na frente (z-40) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: EASE_OUT_EXPO }}
        className="relative z-40 w-full flex flex-col items-center gap-1.5 px-4 -mt-14 sm:-mt-16"
      >
        <span className="bg-black/80 border border-white/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] sm:text-[10px] uppercase tracking-widest text-zinc-200">
          MANAUS • ENVIOS PARA TODO O BRASIL
        </span>

        <div className="flex flex-wrap justify-center gap-1.5 font-[family-name:var(--font-mono)] text-[9px] sm:text-[10px] uppercase tracking-widest text-zinc-300">
          <span className="bg-black/75 border border-white/10 px-2 py-0.5">
            DROP ATUAL DISPONÍVEL
          </span>
          <span className="bg-black/75 border border-white/10 px-2 py-0.5">
            PEÇAS ÚNICAS
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 w-full max-w-md sm:max-w-none sm:w-auto mt-1">
          <a
            href="https://instagram.com/kosmic.day_"
            target="_blank"
            rel="noreferrer"
            className="bg-[#f4f3ee] text-[#0c0d0c] font-[family-name:var(--font-mono)] font-bold uppercase tracking-wider text-[11px] px-6 py-2.5 hover:bg-white transition text-center"
          >
            VER DROP NO INSTAGRAM →
          </a>

          <a
            href="#fale-conosco"
            className="bg-black/85 border border-white/25 hover:border-white text-white font-[family-name:var(--font-mono)] font-bold uppercase tracking-wider text-[11px] px-6 py-2.5 transition text-center"
          >
            COMO COMPRAR
          </a>
        </div>
      </motion.div>
    </section>
  );
}