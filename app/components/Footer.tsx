'use client';

const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/SEU_LINK_DO_GRUPO';
const INSTAGRAM_URL = 'https://instagram.com/kosmic.day_';
const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full border-t border-white/10 bg-[#0c0d0c] px-6 md:px-12 pt-14 pb-10">
      <div className="mx-auto max-w-6xl">
        {/* Linha superior: Assinatura + Navegação + Voltar ao topo */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-white/10">
          {/* Bloco da Marca */}
          <div className="max-w-sm">
            <a
              href="#"
              className="inline-block font-[family-name:var(--font-display)] text-3xl sm:text-4xl uppercase tracking-wide text-[#f4f3ee]"
            >
              KOSMIC DAY
            </a>
            <p className="font-[family-name:var(--font-mono)] text-xs leading-relaxed text-zinc-400 mt-2">
              Curadoria streetwear &amp; vintage com peças únicas (1 de 1). De Manaus para todo o Brasil.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 border border-white/15 bg-[#131413] px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-zinc-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>MANAUS // AM • BR</span>
            </div>
          </div>

          {/* Colunas de Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 font-[family-name:var(--font-mono)] text-xs">
            {/* Navegação interna */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500 mb-3">
                NAVEGAÇÃO
              </p>
              <ul className="space-y-2.5 text-zinc-300">
                <li>
                  <a href="#drops" className="hover:text-[#f4f3ee] transition">
                    Drops
                  </a>
                </li>
                <li>
                  <a
                    href="#diferenciais"
                    className="hover:text-[#f4f3ee] transition"
                  >
                    Diferenciais
                  </a>
                </li>
                <li>
                  <a
                    href="#quem-usa"
                    className="hover:text-[#f4f3ee] transition"
                  >
                    Quem Usa
                  </a>
                </li>
                <li>
                  <a
                    href="#fale-conosco"
                    className="hover:text-[#f4f3ee] transition"
                  >
                    Fale Conosco
                  </a>
                </li>
              </ul>
            </div>

            {/* Canais oficiais */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500 mb-3">
                CANAIS
              </p>
              <ul className="space-y-2.5 text-zinc-300">
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#f4f3ee] transition inline-flex items-center gap-1"
                  >
                    <span>@kosmic.day_</span>
                    <span className="text-zinc-500">↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#f4f3ee] transition inline-flex items-center gap-1"
                  >
                    <span>Grupo VIP</span>
                    <span className="text-zinc-500">↗</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Botão voltar ao topo */}
            <div className="col-span-2 sm:col-span-1 flex sm:justify-end items-start">
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Voltar ao topo da página"
                className="border border-white/15 bg-[#131413] hover:border-white/40 px-4 py-2.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[#f4f3ee] transition cursor-pointer"
              >
                TOPO ↑
              </button>
            </div>
          </div>
        </div>

        {/* Linha inferior: Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-zinc-500">
          <span>© {COPYRIGHT_YEAR} KOSMIC DAY. TODOS OS DIREITOS RESERVADOS.</span>
          <span>1 DE 1 // PEÇAS ÚNICAS</span>
        </div>
      </div>
    </footer>
  );
}