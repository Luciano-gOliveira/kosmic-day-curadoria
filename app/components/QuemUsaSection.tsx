"use client";

import { useEffect, useRef } from "react";
import { AmbientBackdrop } from "./AmbientBackdrop";
import { Reveal } from "./Reveal";

interface FeedbackItem {
  id: string;
  cliente: string;
  detalhe: string;
  quote: string;
  printSrc: string;
}

const FEEDBACKS: FeedbackItem[] = [
  {
    id: "fb-1",
    cliente: "Cliente // Drop Direct",
    detalhe: "PEÇA CHEIROSA & ENVIO",
    quote:
      "Chegou!!!!!! Muito lindoooooo e cheiroso... Vou comprar mais de vcs",
    printSrc: "/feedbacks/fb-1.png",
  },
  {
    id: "fb-2",
    cliente: "Cliente // Camisa",
    detalhe: "PERFEITO ESTADO",
    quote:
      "Ameiiii, camisa em perfeito estado e cheirosa. Irei com toda certeza comprar outras vezes",
    printSrc: "/feedbacks/fb-2.png",
  },
  {
    id: "fb-3",
    cliente: "Cliente // Camisa",
    detalhe: "CHEIRO & QUALIDADE",
    quote:
      "Chegou aqui!!!! Camisa perfeita demais. Cheirinho muito bom cr... Em breve vou comprar mais",
    printSrc: "/feedbacks/fb-3.png",
  },
  {
    id: "fb-4",
    cliente: "Cliente // Casaco",
    detalhe: "COM BRINDES",
    quote:
      "o casaco é muito cheiroso e bonito!! mt obrigada, adorei os brindes q vem junto",
    printSrc: "/feedbacks/fb-4.png",
  },
  {
    id: "fb-5",
    cliente: "Cliente // Jaqueta",
    detalhe: "RECORRÊNCIA",
    quote:
      "chegoooouuu mds a Jaqueta é linda e mt cheirosa,vou comprar mais vezes!!!!!",
    printSrc: "/feedbacks/fb-5.png",
  },
  {
    id: "fb-6",
    cliente: "Cliente // Camisa",
    detalhe: "BRINDES KOSMIC",
    quote: "muito obrigado adorei a camisa e os brindes zinhos",
    printSrc: "/feedbacks/fb-6.png",
  },
];

const INFINITE_FEEDBACKS = [...FEEDBACKS, ...FEEDBACKS, ...FEEDBACKS];

export default function QuemUsaSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const getStepWidth = (el: HTMLDivElement) => {
    const cards = el.querySelectorAll<HTMLElement>("[data-feedback-card]");
    if (cards.length >= 2) {
      return cards[1].offsetLeft - cards[0].offsetLeft;
    }
    return cards[0] ? cards[0].offsetWidth + 20 : 380;
  };

  const getCycleWidth = (el: HTMLDivElement) => {
    const cards = el.querySelectorAll<HTMLElement>("[data-feedback-card]");
    if (cards.length > FEEDBACKS.length) {
      return cards[FEEDBACKS.length].offsetLeft - cards[0].offsetLeft;
    }
    return getStepWidth(el) * FEEDBACKS.length;
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const cycleWidth = getCycleWidth(el);
    const prevBehavior = el.style.scrollBehavior;
    el.style.scrollBehavior = "auto";
    el.scrollLeft = cycleWidth;
    el.style.scrollBehavior = prevBehavior;
  }, []);

  const handleScrollSync = () => {
    const el = trackRef.current;
    if (!el) return;

    const cycleWidth = getCycleWidth(el);
    if (cycleWidth <= 0) return;

    if (el.scrollLeft >= cycleWidth * 2) {
      const prevBehavior = el.style.scrollBehavior;
      el.style.scrollBehavior = "auto";
      el.scrollLeft -= cycleWidth;
      el.style.scrollBehavior = prevBehavior;
    } else if (el.scrollLeft <= cycleWidth * 0.25) {
      const prevBehavior = el.style.scrollBehavior;
      el.style.scrollBehavior = "auto";
      el.scrollLeft += cycleWidth;
      el.style.scrollBehavior = prevBehavior;
    }
  };

  const scrollByCard = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;

    const step = getStepWidth(el);

    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="quem-usa"
      className="relative w-full scroll-mt-16 md:scroll-mt-20 py-14 md:py-24 bg-[#0c0d0c] overflow-x-clip"
    >
      {/* Cabeçalho da seção */}
      <Reveal y={18} className="mx-auto max-w-6xl px-5 sm:px-6 md:px-12 mb-7 sm:mb-8">
        <p className="font-[family-name:var(--font-mono)] text-[10px] md:text-xs uppercase tracking-[0.28em] text-zinc-400 mb-2">
          QUEM USA // PROVA SOCIAL
        </p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-[family-name:var(--font-display)] text-[2.15rem] sm:text-5xl md:text-6xl uppercase tracking-[-0.01em] leading-[0.94] text-[#f4f3ee]">
            O QUE FALAM DA KOSMIC DAY.
          </h2>

          {/* Apenas as setas */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Feedback anterior"
              className="w-10 h-10 border border-white/15 bg-[#131413] hover:border-white/40 flex items-center justify-center font-[family-name:var(--font-mono)] text-xs text-[#f4f3ee] transition cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Próximo feedback"
              className="w-10 h-10 border border-white/15 bg-[#131413] hover:border-white/40 flex items-center justify-center font-[family-name:var(--font-mono)] text-xs text-[#f4f3ee] transition cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      </Reveal>

      {/* Faixa editorial larga com respiro inferior para a sobreposição dos cards */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <Reveal
          delay={0.08}
          y={22}
          className="relative w-full min-h-[215px] sm:min-h-[260px] border border-white/10 bg-[#141614] overflow-hidden flex items-start"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(circle at 78% 40%, rgba(244,243,238,0.14) 0%, rgba(12,13,12,0.2) 55%, rgba(12,13,12,0.92) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0c0d0c] via-[#0c0d0c]/60 to-transparent"
          />

          {/* Conteúdo editorial dentro da faixa */}
          <div className="relative z-10 px-5 sm:px-10 pt-7 sm:pt-8 pb-14 sm:pb-16 max-w-2xl">
            <span className="inline-block border border-white/15 bg-black/60 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-zinc-300 mb-3">
              DROPS REAIS // CLIENTES KOSMIC
            </span>
            <p className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl uppercase tracking-tight leading-[0.96] text-[#f4f3ee]">
              PEÇA ÚNICA NÃO PEDE FAVOR. QUEM VESTE, FALA.
            </p>
            <p className="font-[family-name:var(--font-mono)] text-xs text-zinc-400 mt-2.5 max-w-md">
              Feedbacks diretos de quem garimpou com a gente em Manaus e em
              outros estados.
            </p>
          </div>
          <AmbientBackdrop
            src="/ambient/tijolos.jpg"
            mode="environment"
            objectPosition="object-[50%_72%]"
            maskPosition="76% 60%"
            maskSize="72% 95%"
            opacity={0.16}
            mouseStrength={6}
            scrollStrength={30}
          />
        </Reveal>

        {/* Carrossel infinito alinhado sem folga extra à esquerda */}
        <div
          ref={trackRef}
          onScroll={handleScrollSync}
          className="relative z-20 -mt-8 sm:-mt-10 flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory sm:snap-none pb-4 px-0 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {INFINITE_FEEDBACKS.map((item, idx) => {
            const realIndex = idx % FEEDBACKS.length;

            return (
              <article
                key={`${item.id}-${idx}`}
                data-feedback-card
                className="shrink-0 snap-start w-[88%] sm:w-[340px] md:w-[360px] border border-white/15 bg-[#121312]/95 backdrop-blur-sm hover:border-white/35 p-4 sm:p-5 shadow-[0_20px_40px_rgba(0,0,0,0.75)] transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    <span>{item.detalhe}</span>
                    <span>0{realIndex + 1}</span>
                  </div>

                  {/* Print real da conversa sem cortar mensagens */}
                  <div className="mb-3.5 sm:mb-4 min-h-[136px] max-h-48 sm:h-44 w-full overflow-hidden border border-white/10 bg-[#0d1012] flex items-center justify-center p-2">
                    <img
                      src={item.printSrc}
                      alt={`Print de feedback de ${item.cliente}`}
                      loading="lazy"
                      decoding="async"
                      className="max-h-40 sm:max-h-full w-auto max-w-full object-contain"
                    />
                  </div>

                  <p className="font-[family-name:var(--font-mono)] text-xs leading-relaxed text-zinc-200">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}