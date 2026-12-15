"use client";

import { useEffect, useState, type MouseEvent } from "react";

const NAV_LINKS = [
  { label: "DROPS", href: "#drops" },
  { label: "DIFERENCIAIS", href: "#diferenciais" },
  { label: "QUEM USA", href: "#quem-usa" },
  { label: "FALE CONOSCO", href: "#fale-conosco" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleSmoothNav = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;

    const targetId = href.slice(1);
    const targetEl = document.getElementById(targetId);

    if (targetEl) {
      e.preventDefault();
      setMenuOpen(false);
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${
        scrolled || menuOpen
          ? "bg-[#0c0d0c]/95 border-white/10 backdrop-blur-md"
          : "bg-[#0c0d0c]/80 border-white/5 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-6xl h-16 md:h-20 px-4 sm:px-6 md:px-12 flex items-center justify-between gap-3">
        {/* Marca */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl uppercase tracking-tight text-[#f4f3ee] shrink-0"
        >
          KOSMIC DAY
        </a>

        {/* Navegação Desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleSmoothNav(e, item.href)}
              className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-zinc-300 hover:text-[#f4f3ee] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Selo local + Botão Mobile */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="border border-white/20 bg-[#131413] px-2.5 sm:px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#f4f3ee]">
            MANAUS • BR
          </span>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            className="md:hidden w-9 h-9 border border-white/15 bg-[#131413] hover:border-white/40 flex flex-col items-center justify-center gap-1.5 text-[#f4f3ee] transition cursor-pointer"
          >
            <span
              className={`block h-[1.5px] w-4 bg-current transition-transform duration-200 ${
                menuOpen ? "translate-y-[4.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-4 bg-current transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[1.5px] w-4 bg-current transition-transform duration-200 ${
                menuOpen ? "-translate-y-[4.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {menuOpen && (
        <nav
          aria-label="Navegação mobile"
          className="md:hidden border-t border-white/10 bg-[#0c0d0c] px-5 py-6 space-y-4"
        >
          <ul className="space-y-3">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleSmoothNav(e, item.href)}
                  className="flex items-center justify-between py-2 border-b border-white/10 font-[family-name:var(--font-display)] text-2xl uppercase tracking-wide text-[#f4f3ee] hover:text-zinc-300 transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-[family-name:var(--font-mono)] text-[10px] text-zinc-500">
                    0{idx + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <a
              href="#fale-conosco"
              onClick={(e) => handleSmoothNav(e, "#fale-conosco")}
              className="block w-full bg-[#f4f3ee] hover:bg-white text-[#0c0d0c] px-4 py-3 text-center font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.18em] transition"
            >
              GARANTIR NO WHATSAPP →
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}