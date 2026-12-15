"use client";

import { useEffect, useRef, useState } from "react";
import { GridNetwork } from "./GridNetwork";
import { Reveal } from "./Reveal";
import { ScrollModelOverlay } from "./ScrollModelOverlay";

const DIFERENCIAIS = [
  {
    titulo: "CURADORIA SELECIONADA",
    descricao:
      "Modelagens baggy, oversized e peças raras com história. Nada de garimpo aleatório.",
    icone: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    titulo: "PEÇAS ÚNICAS (1 DE 1)",
    descricao:
      "Sem repetir estilo no rolê. O que você garante no drop é só seu.",
    icone: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
      </svg>
    ),
  },
  {
    titulo: "MEDIDAS E CAIMENTO REAIS",
    descricao:
      "Largura, comprimento e modelagem conferidos e informados antes de fechar.",
    icone: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
        <path d="m14.5 12.5 2-2" />
        <path d="m11.5 9.5 2-2" />
        <path d="m8.5 6.5 2-2" />
        <path d="m17.5 15.5 2-2" />
      </svg>
    ),
  },
  {
    titulo: "DROP DIRECT // WHATSAPP",
    descricao:
      "Sem burocracia de carrinho: viu no drop, gostou, chamou e reservou.",
    icone: (
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

export default function DiferenciaisSection() {
  const photoRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = photoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="diferenciais"
      className="relative scroll-mt-16 md:scroll-mt-20 py-14 md:py-24 px-5 sm:px-6 md:px-12 bg-[#0c0d0c] overflow-x-clip"
    >
      <GridNetwork />

      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 35%, rgba(255,255,255,0.06) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <Reveal y={18} className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 md:mb-14">
          <p className="font-[family-name:var(--font-mono)] text-[10px] md:text-xs uppercase tracking-[0.28em] text-zinc-400 mb-3">
            POR QUE KOSMIC DAY?
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[2.15rem] sm:text-5xl md:text-6xl uppercase tracking-[-0.01em] leading-[0.94] text-[#f4f3ee]">
            ALÉM DE ROUPAS USADAS.
            <br />
            CURADORIA COM IDENTIDADE.
          </h2>
        </Reveal>

        {/* Grid assimétrico alinhado pelo topo com os cards no desktop e centralizado no mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-start">
          {/* Bloco dos modelos: compacto no mobile para não sobrar buraco antes dos cards, intacto no lg */}
          <div
            ref={photoRef}
            className="lg:col-span-5 relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:max-w-none"
          >
            <div className="relative w-full h-[285px] sm:h-[360px] lg:h-[430px]">
              {/* Modelo de Brasil menor ao lado */}
              <div
                className={`absolute right-1 sm:right-0 top-9 sm:top-12 lg:top-16 z-10 w-[39%] lg:w-[40%] h-[205px] sm:h-[255px] lg:h-[300px] transition-all duration-[2000ms] delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                  isVisible
                    ? "opacity-100 translate-x-0 translate-y-0"
                    : "opacity-0 translate-x-5 translate-y-3"
                }`}
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to top, transparent 8%, rgba(0,0,0,0.35) 26%, #000 52%, #000 100%)",
                  maskImage:
                    "linear-gradient(to top, transparent 8%, rgba(0,0,0,0.35) 26%, #000 52%, #000 100%)",
                }}
              >
                <ScrollModelOverlay
                  src="/ambient/modelo-brasil.png"
                  scrollRange={10}
                  className="w-full h-full"
                  imgClassName="object-contain object-bottom contrast-105"
                />
              </div>

              {/* Modelo sentado alinhado no topo */}
              <div
                className={`relative z-20 w-[80%] lg:w-[82%] h-full transition-all duration-[1800ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                  isVisible
                    ? "opacity-100 translate-x-0 translate-y-0"
                    : "opacity-0 -translate-x-5 translate-y-3"
                }`}
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to top, transparent 10%, rgba(0,0,0,0.32) 26%, #000 48%, #000 100%)",
                  maskImage:
                    "linear-gradient(to top, transparent 10%, rgba(0,0,0,0.32) 26%, #000 48%, #000 100%)",
                }}
              >
                <img
                  src="/diferenciais-modelo.webp"
                  alt="Modelo da curadoria Kosmic Day"
                  decoding="async"
                  className="w-full h-full object-contain object-top contrast-105"
                />
              </div>
            </div>
          </div>

          {/* Grid 2x2 de cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {DIFERENCIAIS.map((item, index) => (
              <Reveal key={item.titulo} delay={index * 0.08} y={20}>
                <div className="h-full group border border-white/10 bg-[#131413]/90 hover:border-white/30 hover:bg-[#171917] p-5 sm:p-6 transition-all duration-300">
                  <div className="w-9 h-9 border border-white/15 bg-black/50 flex items-center justify-center mb-4 sm:mb-5 text-[#f4f3ee] group-hover:border-white/40 transition">
                    {item.icone}
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl uppercase tracking-wide text-[#f4f3ee] mb-2">
                    {item.titulo}
                  </h3>
                  <p className="font-[family-name:var(--font-mono)] text-xs leading-relaxed text-zinc-400">
                    {item.descricao}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}