# Kosmic Day — Curadoria Streetwear & Vintage (1 de 1)

Landing page editorial em dark mode para a **Kosmic Day**, curadoria de peças streetwear e vintage únicas (**1 de 1**) com base em **Manaus (AM)** e envios para todo o Brasil.

## Stack & Tecnologias

- **Framework:** Next.js (App Router)
- **Estilização:** Tailwind CSS
- **Animações:** Framer Motion e animações CSS/scroll
- **Tipografia:** Fontes Display e Monospace (`var(--font-display)` e `var(--font-mono)`)
- **Ícones de aplicação:** `next/og` (`ImageResponse`) em `app/icon.tsx` e `app/apple-icon.tsx`

## Estrutura & Seções

- **Navbar (`Navbar.tsx`):** navegação fixa com rolagem suave para as seções (`#drops`, `#diferenciais`, `#quem-usa`, `#fale-conosco`), selo `MANAUS • BR` e menu mobile com bloqueio de scroll enquanto aberto e fechamento via `Escape`.
- **Hero (`HeroSection.tsx`):** abertura escalonada (textos, modelo central, modelo da esquerda e modelo da direita), parallax no scroll e degradê inferior acompanhando o movimento para evitar cortes visuais em diferentes alturas de tela.
- **Faixa contínua (`MarqueeBar.tsx`):** marquee em loop infinito contínuo sem pausa no hover.
- **Diferenciais (`DiferenciaisSection.tsx`):** grade de diferenciais (`Curadoria Selecionada`, `Peças Únicas (1 de 1)`, `Medidas e Caimento Reais`, `Drop Direct // WhatsApp`) combinada com composição visual dos modelos ajustada para mobile e desktop.
- **Quem Usa (`QuemUsaSection.tsx`):** carrossel infinito de feedbacks reais de clientes com prints e suporte a `scroll-snap` no mobile.
- **Fale Conosco (`FaleConoscoSection.tsx`):** painel interativo com abas (`Antecipados`, `Garimpo` e `Envio & Dúvidas`), prévia dinâmica da mensagem e disparo direto para o WhatsApp ou Grupo VIP.

## Como rodar localmente

Instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm run dev