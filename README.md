# Portal do Cidadão Expresso

Projeto acadêmico (Design de interação, navegação e interface). Estilo visual do portal de Goiás + elementos do portal de Brasília, com foco em usabilidade e acessibilidade.

**Stack:** React 18, Vite, Tailwind CSS 3, JavaScript, HTML e CSS.

## Como rodar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist
npm run preview  # testa o build
```

## Estrutura
- `src/components/` – componentes (TopBar, Header, Hero, Services, ServiceCard, Calendar, DiarioOficial, News, Conheca, Footer, SkipLinks, Button)
- `src/data/content.js` – conteúdo (serviços, notícias, links)
- `src/hooks/useAccessibility.js` – fonte e alto contraste
- `tailwind.config.js` + `src/index.css` – tokens de cor (tema claro, escuro e alto contraste)

## Acessibilidade implementada
Links de salto, landmarks (header, nav, main, footer), abas com ARIA e setas do teclado, foco visível, `aria-live` na busca e nas notícias, calendário com rótulos, tema claro/escuro, alto contraste, ajuste de fonte, `prefers-reduced-motion`.

## Testes sugeridos para o relatório
Lighthouse (Acessibilidade), validador W3C, NVDA ou VoiceOver, navegação só com teclado.
