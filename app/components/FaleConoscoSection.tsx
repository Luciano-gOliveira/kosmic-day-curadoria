'use client';

import { useState } from 'react';
import { BenchParallaxBackdrop } from './BenchParallaxBackdrop';
import { Reveal } from './Reveal';

type TabId = 'antecipados' | 'garimpo' | 'envio';

interface TabOption {
  id: TabId;
  codigo: string;
  titulo: string;
  subtitulo: string;
}

const TABS: TabOption[] = [
  {
    id: 'antecipados',
    codigo: '01',
    titulo: 'GRUPO VIP // ANTECIPADOS',
    subtitulo: 'Veja as peças antes de irem pro feed.',
  },
  {
    id: 'garimpo',
    codigo: '02',
    titulo: 'GARIMPO SOB MEDIDA',
    subtitulo: 'Avisa o que você procura nos próximos drops.',
  },
  {
    id: 'envio',
    codigo: '03',
    titulo: 'MANAUS & ENVIOS',
    subtitulo: 'Tire dúvidas de medida, retirada ou frete.',
  },
];

const CATEGORIAS_PECA = [
  'Camisa Oversized',
  'Calça Baggy',
  'Jaqueta / Casaco',
  'Peça Vintage 1 de 1',
];

const WHATSAPP_NUMBER = '5592920029241';
const WHATSAPP_GROUP_URL =
  'https://chat.whatsapp.com/G9klgJsKIEnAhD5QRAehaw?s=cl&p=i&ilr=4&amv=0&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0DMTAwAHBkb2YCc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGnvveYb8e1RdNrA22_bQjN8Lp2z_o8OP4bz1IGtqFPQusDqJsjaTu9umwaaPs_aem_9ZgiEwfKgzWbi-bWS-j-mw';
const INSTAGRAM_URL = 'https://instagram.com/kosmic.day_';

export default function FaleConoscoSection() {
  const [activeTab, setActiveTab] = useState<TabId>('antecipados');

  // Estados da aba Garimpo
  const [selectedCategorias, setSelectedCategorias] = useState<string[]>([
    'Camisa Oversized',
  ]);
  const [tamanhoPreferido, setTamanhoPreferido] = useState('');
  const [referenciaGarimpo, setReferenciaGarimpo] = useState('');

  // Estados da aba Envio / Dúvidas
  const [modalidadeEntrega, setModalidadeEntrega] = useState<'manaus' | 'brasil'>(
    'manaus'
  );
  const [duvidaTexto, setDuvidaTexto] = useState('');

  const activeIndex = TABS.findIndex((t) => t.id === activeTab);

  const toggleCategoria = (cat: string) => {
    setSelectedCategorias((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const getGarimpoMessage = () => {
    const pecas =
      selectedCategorias.length > 0
        ? selectedCategorias.join(', ')
        : 'Peças selecionadas';

    return [
      'Salve! Vim pelo site da *Kosmic Day* e queria sinalizar interesse pro próximo garimpo:',
      `• *Buscando:* ${pecas}`,
      tamanhoPreferido.trim()
        ? `• *Caimento / Tamanho:* ${tamanhoPreferido.trim()}`
        : null,
      referenciaGarimpo.trim()
        ? `• *Estilo / Referência:* ${referenciaGarimpo.trim()}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const getEnvioMessage = () => {
    const localLabel =
      modalidadeEntrega === 'manaus'
        ? 'Manaus (entrega / retirada local)'
        : 'Envio para outro estado';

    return [
      'Salve! Vim pelo site da *Kosmic Day* e tenho uma dúvida rápida:',
      `• *Modalidade:* ${localLabel}`,
      duvidaTexto.trim() ? `• *Mensagem:* ${duvidaTexto.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildWhatsAppUrl = (message: string) => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const handleOpenWhatsAppGarimpo = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(
      buildWhatsAppUrl(getGarimpoMessage()),
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleOpenWhatsAppEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(
      buildWhatsAppUrl(getEnvioMessage()),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="fale-conosco"
      className="relative scroll-mt-16 md:scroll-mt-20 w-full pt-16 pb-24 sm:py-20 md:py-28 px-5 sm:px-6 md:px-12 bg-[#0c0d0c] border-t border-white/10 overflow-x-clip"
    >
      {/* Camada de fundo com quadra + modelos das laterais em movimento diferencial */}
      <BenchParallaxBackdrop
        leftModelSrc="/ambient/modelo-sentada.webp"
        rightModelSrc="/ambient/modelo-sentado.webp"
        modelsOpacity={0.22}
        className="inset-0 z-[2]"
      />

      {/* Brilho sutil de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3] opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 25%, rgba(244,243,238,0.08) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <Reveal y={18} className="max-w-3xl mb-10 sm:mb-12 md:mb-14">
          <p className="font-[family-name:var(--font-mono)] text-[10px] md:text-xs uppercase tracking-[0.28em] text-zinc-400 mb-3">
            DROP DIRECT // CONEXÃO DIRETA
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[2.15rem] sm:text-5xl md:text-6xl uppercase tracking-[-0.01em] leading-[0.94] text-[#f4f3ee]">
            SEM CARRINHO TRAVADO.
            <br />
            CHAMA DIRETO E GARANTE.
          </h2>
        </Reveal>

        {/* Grid principal: Fluxo à esquerda + Painel interativo com abas à direita */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-start">
          {/* Coluna Esquerda: Como funciona + Atalhos */}
          <Reveal delay={0.06} y={22} className="lg:col-span-5 space-y-4 sm:space-y-5 min-w-0">
            <div className="border border-white/10 bg-[#131413]/90 p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-[#f4f3ee]">
                  COMO FUNCIONA O DROP
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[10px] text-zinc-500">
                  1 DE 1
                </span>
              </div>

              <ol className="space-y-4">
                <li className="flex gap-3.5">
                  <span className="shrink-0 w-6 h-6 border border-white/20 bg-black/60 flex items-center justify-center font-[family-name:var(--font-mono)] text-[10px] text-[#f4f3ee]">
                    01
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-lg uppercase tracking-wide text-[#f4f3ee]">
                      ACOMPANHE OS SPOILERS
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-xs text-zinc-400 leading-relaxed mt-0.5">
                      As peças chegam primeiro no grupo do WhatsApp e depois vão
                      para o Instagram.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3.5">
                  <span className="shrink-0 w-6 h-6 border border-white/20 bg-black/60 flex items-center justify-center font-[family-name:var(--font-mono)] text-[10px] text-[#f4f3ee]">
                    02
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-lg uppercase tracking-wide text-[#f4f3ee]">
                      CONFERE MEDIDAS REAIS
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-xs text-zinc-400 leading-relaxed mt-0.5">
                      Largura, comprimento e estado detalhados antes de fechar.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3.5">
                  <span className="shrink-0 w-6 h-6 border border-white/20 bg-black/60 flex items-center justify-center font-[family-name:var(--font-mono)] text-[10px] text-[#f4f3ee]">
                    03
                  </span>
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-lg uppercase tracking-wide text-[#f4f3ee]">
                      RESERVA NO WHATSAPP
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-xs text-zinc-400 leading-relaxed mt-0.5">
                      Combinou, fechou: entrega em Manaus ou envio embalado e
                      cheiroso para todo o Brasil.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            {/* Links rápidos externos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-white/10 bg-[#131413] hover:border-white/35 p-4 transition-all duration-300 flex items-center justify-between"
              >
                <div>
                  <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    VITRINE OFICIAL
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-lg uppercase tracking-wide text-[#f4f3ee]">
                    @KOSMIC.DAY_
                  </span>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-xs text-zinc-400 group-hover:text-[#f4f3ee] group-hover:translate-x-0.5 transition-all">
                  ↗
                </span>
              </a>

              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-white/10 bg-[#131413] hover:border-white/35 p-4 transition-all duration-300 flex items-center justify-between"
              >
                <div>
                  <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    SPOILERS
                  </span>
                  <span className="font-[family-name:var(--font-display)] text-lg uppercase tracking-wide text-[#f4f3ee]">
                    GRUPO VIP
                  </span>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-xs text-zinc-400 group-hover:text-[#f4f3ee] group-hover:translate-x-0.5 transition-all">
                  ↗
                </span>
              </a>
            </div>
          </Reveal>

          {/* Coluna Direita: Painel com Abas Animadas */}
          <Reveal delay={0.14} y={22} className="lg:col-span-7 min-w-0">
            <div className="border border-white/15 bg-[#121312]/95 p-4 sm:p-7 shadow-[0_24px_50px_rgba(0,0,0,0.65)]">
              {/* Barra de Abas com indicador deslizante no desktop */}
              <div
                role="tablist"
                aria-label="Opções de contato Kosmic Day"
                className="relative grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-0 border border-white/10 bg-black/50 p-1 mb-6"
              >
                {/* Indicador animado em telas sm+ */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/3)] bg-[#f4f3ee] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: `translateX(${activeIndex * 100}%)`,
                  }}
                />

                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative z-10 px-3 py-2.5 text-left sm:text-center font-[family-name:var(--font-mono)] text-[10px] md:text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-[#f4f3ee] sm:bg-transparent text-[#0c0d0c] font-bold'
                          : 'text-zinc-400 hover:text-[#f4f3ee]'
                      }`}
                    >
                      <span className="opacity-60 mr-1">{tab.codigo}.</span>
                      {tab.id === 'antecipados'
                        ? 'Antecipados'
                        : tab.id === 'garimpo'
                          ? 'Garimpo'
                          : 'Envio & Dúvidas'}
                    </button>
                  );
                })}
              </div>

              {/* Conteúdo da Aba com transição suave ao trocar (key={activeTab}) */}
              <div
                key={activeTab}
                className="animate-[fadeSlideIn_320ms_cubic-bezier(0.22,1,0.36,1)]"
              >
                {/* Cabeçalho dinâmico da aba */}
                <div className="mb-6 pb-4 border-b border-white/10">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f3ee]">
                    {TABS[activeIndex].titulo}
                  </h3>
                  <p className="font-[family-name:var(--font-mono)] text-xs text-zinc-400 mt-1">
                    {TABS[activeIndex].subtitulo}
                  </p>
                </div>

                {/* ABA 1: GRUPO VIP / ANTECIPADOS */}
                {activeTab === 'antecipados' && (
                  <div className="space-y-5">
                    <div className="border border-white/10 bg-black/40 p-4 sm:p-5 space-y-3">
                      <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-zinc-300">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>ACESSO ABERTO // SEM SPAM</span>
                      </div>
                      <p className="font-[family-name:var(--font-mono)] text-xs text-zinc-300 leading-relaxed">
                        Como cada peça é única (1 de 1), quem está no grupo vê
                        fotos, medidas e valores primeiro — antes de qualquer
                        postagem aberta.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <a
                        href={WHATSAPP_GROUP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-[#f4f3ee] hover:bg-white text-[#0c0d0c] px-4 sm:px-5 py-3.5 text-center font-[family-name:var(--font-mono)] text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] leading-snug transition"
                      >
                        ENTRAR NO GRUPO DE ANTECIPADOS →
                      </a>

                      <a
                        href={buildWhatsAppUrl(
                          'Salve! Vim pelo site da Kosmic Day e quero ficar por dentro dos próximos drops.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-white/20 hover:border-white/50 bg-transparent text-[#f4f3ee] px-4 sm:px-5 py-3.5 text-center font-[family-name:var(--font-mono)] text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] leading-snug transition"
                      >
                        CHAMAR NO PRIVADO
                      </a>
                    </div>
                  </div>
                )}

                {/* ABA 2: GARIMPO SOB MEDIDA */}
                {activeTab === 'garimpo' && (
                  <form onSubmit={handleOpenWhatsAppGarimpo} className="space-y-5">
                    <div>
                      <label className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-zinc-400 mb-2.5">
                        O QUE VOCÊ CURTE GARIMPAR?
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {CATEGORIAS_PECA.map((cat) => {
                          const active = selectedCategorias.includes(cat);
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => toggleCategoria(cat)}
                              className={`px-3 py-2 border font-[family-name:var(--font-mono)] text-[11px] transition-all duration-200 cursor-pointer ${
                                active
                                  ? 'border-[#f4f3ee] bg-[#f4f3ee] text-[#0c0d0c] font-bold'
                                  : 'border-white/15 bg-black/40 text-zinc-300 hover:border-white/35'
                              }`}
                            >
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="kosmic-tamanho"
                          className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-zinc-400 mb-2"
                        >
                          CAIMENTO / TAMANHO (OPCIONAL)
                        </label>
                        <input
                          id="kosmic-tamanho"
                          type="text"
                          value={tamanhoPreferido}
                          onChange={(e) => setTamanhoPreferido(e.target.value)}
                          placeholder="Ex: G boxy, calça 42 larga..."
                          className="w-full border border-white/15 bg-black/50 focus:border-[#f4f3ee] focus:outline-none px-3.5 py-2.5 font-[family-name:var(--font-mono)] text-xs text-[#f4f3ee] placeholder:text-zinc-600 transition"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="kosmic-ref"
                          className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-zinc-400 mb-2"
                        >
                          ESTILO OU COR (OPCIONAL)
                        </label>
                        <input
                          id="kosmic-ref"
                          type="text"
                          value={referenciaGarimpo}
                          onChange={(e) => setReferenciaGarimpo(e.target.value)}
                          placeholder="Ex: preta estonada, racing, vintage..."
                          className="w-full border border-white/15 bg-black/50 focus:border-[#f4f3ee] focus:outline-none px-3.5 py-2.5 font-[family-name:var(--font-mono)] text-xs text-[#f4f3ee] placeholder:text-zinc-600 transition"
                        />
                      </div>
                    </div>

                    <div className="border border-white/10 bg-black/50 p-3.5 overflow-x-clip">
                      <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-1.5">
                        PRÉVIA DA MENSAGEM
                      </span>
                      <p className="whitespace-pre-line break-words font-[family-name:var(--font-mono)] text-[11px] leading-relaxed text-zinc-300">
                        {getGarimpoMessage()}
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#f4f3ee] hover:bg-white text-[#0c0d0c] px-4 sm:px-5 py-3.5 font-[family-name:var(--font-mono)] text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] leading-snug transition cursor-pointer"
                    >
                      ENVIAR PREFERÊNCIA NO WHATSAPP →
                    </button>
                  </form>
                )}

                {/* ABA 3: DÚVIDAS & ENVIO */}
                {activeTab === 'envio' && (
                  <form onSubmit={handleOpenWhatsAppEnvio} className="space-y-5">
                    <div>
                      <label className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-zinc-400 mb-2.5">
                        ONDE VOCÊ ESTÁ?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setModalidadeEntrega('manaus')}
                          className={`p-3 border text-left font-[family-name:var(--font-mono)] text-xs transition cursor-pointer ${
                            modalidadeEntrega === 'manaus'
                              ? 'border-[#f4f3ee] bg-[#f4f3ee] text-[#0c0d0c] font-bold'
                              : 'border-white/15 bg-black/40 text-zinc-300 hover:border-white/35'
                          }`}
                        >
                          MANAUS // AM
                          <span
                            className={`block text-[10px] mt-0.5 font-normal ${
                              modalidadeEntrega === 'manaus'
                                ? 'text-zinc-800'
                                : 'text-zinc-500'
                            }`}
                          >
                            Entrega ou retirada
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setModalidadeEntrega('brasil')}
                          className={`p-3 border text-left font-[family-name:var(--font-mono)] text-xs transition cursor-pointer ${
                            modalidadeEntrega === 'brasil'
                              ? 'border-[#f4f3ee] bg-[#f4f3ee] text-[#0c0d0c] font-bold'
                              : 'border-white/15 bg-black/40 text-zinc-300 hover:border-white/35'
                          }`}
                        >
                          OUTRO ESTADO
                          <span
                            className={`block text-[10px] mt-0.5 font-normal ${
                              modalidadeEntrega === 'brasil'
                                ? 'text-zinc-800'
                                : 'text-zinc-500'
                            }`}
                          >
                            Envio com rastreio
                          </span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="kosmic-duvida"
                        className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-zinc-400 mb-2"
                      >
                        SUA MENSAGEM OU CEP
                      </label>
                      <textarea
                        id="kosmic-duvida"
                        rows={3}
                        value={duvidaTexto}
                        onChange={(e) => setDuvidaTexto(e.target.value)}
                        placeholder="Ex: Queria saber o frete pro CEP 00000-000 ou como funciona a retirada em Manaus..."
                        className="w-full border border-white/15 bg-black/50 focus:border-[#f4f3ee] focus:outline-none px-3.5 py-2.5 font-[family-name:var(--font-mono)] text-xs text-[#f4f3ee] placeholder:text-zinc-600 transition resize-none"
                      />
                    </div>

                    <div className="border border-white/10 bg-black/50 p-3.5 overflow-x-clip">
                      <span className="block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-1.5">
                        PRÉVIA DA MENSAGEM
                      </span>
                      <p className="whitespace-pre-line break-words font-[family-name:var(--font-mono)] text-[11px] leading-relaxed text-zinc-300">
                        {getEnvioMessage()}
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#f4f3ee] hover:bg-white text-[#0c0d0c] px-4 sm:px-5 py-3.5 font-[family-name:var(--font-mono)] text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] leading-snug transition cursor-pointer"
                    >
                      ABRIR CONVERSA NO WHATSAPP →
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}