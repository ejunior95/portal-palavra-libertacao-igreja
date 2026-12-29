<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Site

Next.js 16 (App Router), React 19 e Tailwind CSS 4. O público chega pelo celular.
As regras gerais e as do `@cepl/core` estão no [`AGENTS.md` da raiz](../AGENTS.md).

## Onde cada coisa fica

| Pasta         | O que entra                                                                            |
| ------------- | -------------------------------------------------------------------------------------- |
| `components/` | Interface: `ui/` genérica, `sections/` das páginas, `layout/` fixa, `motion/` com GSAP |
| `app/`        | Rotas. Compõem seções e definem `metadata`                                             |
| `lib/`        | Servidor: hora atual, live, notícias, louvor e endereços                               |

Dentro do site, importe com `@/`.

## Data e hora

- A hora atual vem só de `getNow()` (`lib/now.ts`), dentro de um componente
  assíncrono envolvido em `<Suspense>`. `new Date()` direto na tela quebra a
  página estática e ignora o `MOCK_NOW`.
- Dê ao `fallback` do `<Suspense>` uma altura parecida com a do conteúdo, para a
  página não pular.
- Função com `"use cache"` usa `clock()`, do mesmo arquivo: ali vale a hora em que a
  leitura foi feita.

## Dados de fora

- `getWorship()` (`lib/worship.ts`) lê a planilha de louvor e guarda por 5 minutos.
  Chame fora do `<Suspense>`: assim a leitura fica com a página, e o Next segue
  mostrando a última que deu certo se o Google falhar. O erro que ela solta é de
  propósito.
- Letra que falta na planilha vem do LRCLIB, por `findLyrics()` (`@cepl/core/lyrics`).
  Se ele cair, a canção fica sem letra e a página continua.
- O back atende em `/api/*`, por um `rewrite` para `BACK_URL`. Sem essa variável em
  produção, `backUrl` fica vazio: esconda o que depende dele.

## Componentes

- Prefira Server Components. Use `"use client"` só onde há interação.
- Com `cacheComponents`, o Next mantém a página anterior montada e escondida ao
  navegar. Vídeo, timer e formulário precisam ser parados ou limpos no retorno do
  efeito. Veja `SlideVideo` em `HeroCarousel.tsx` e o `PrayerForm.tsx`.
- Reaproveite `components/ui/` antes de criar peça nova. Para links que podem ser
  internos ou externos, use `SmartLink` ou `Button` com `href`.
- Ícone de menu novo entra em dois lugares: `IconName` em
  `packages/core/navigation.ts` e o mapa em `components/ui/Icon.tsx`.
- Dado que ainda falta cadastrar: esconda o trecho em produção e avise com
  `SetupNote` em desenvolvimento.
- Troca de versículo passa por `components/bible/verse-address.ts`. Âncora comum
  (`<a href="#v16">`) deixa no histórico uma entrada que o Next não reconhece, e o
  "voltar" para na página errada.
- Imagem de um domínio novo precisa entrar em `images.remotePatterns`, no
  `next.config.ts`.

## Visual

- Cor fora da paleta não gera nada: `bg-red-500` e afins ficam sem efeito.
- O Tailwind só enxerga as classes do `@cepl/core` por causa do `@source` em
  `app/globals.css`. Sem ele, parte do visual some sem dar erro.
- Azul-noite fica no carrossel, na Palavra do Dia, no topo das páginas, no rodapé e
  no modo Cantar. O resto é branco e prata.
- Títulos usam `font-display` e os papéis de `text` em `@cepl/core/variants`.
- Todo bloco de fundo azul leva `data-surface="navy"`, que troca a cor do foco.
- O cabeçalho é transparente e as páginas começam por baixo dele. Toda página abre
  com `PageHeader` ou com um bloco azul que reserve `var(--header-h)` no topo.
- Variantes próprias, em `app/globals.css`: `on-air:` vale durante a transmissão,
  `short:` com o celular deitado e `desktop:` no computador, a partir da largura em
  que o menu do topo aparece.
- No computador, a mídia do carrossel aparece inteira. Fora do formato 9 / 16, ela
  precisa de `ratio` em `packages/core/content/hero.ts`.

## Movimento

Estas regras são do computador. O celular tem só as animações do carrossel: não baixa
o GSAP nem anima a troca de páginas. Mantenha assim.

- **CSS primeiro**, em `app/motion.css`: o que depende do estado da tela ou da
  rolagem.
- **GSAP só** para o que segue o mouse ou precisa de inércia, e sempre pelo
  `useScene` (`components/motion/use-scene.ts`). Um `import "gsap"` direto iria para o
  celular.
- Animação de rolagem em CSS (`animation-timeline`) não funciona dentro de
  `overflow-hidden`. Use `overflow-clip`.
- A troca de páginas fica em `app/template.tsx`. Não use `<ViewTransition>` em outro
  lugar: só de existir numa página, ele anima a troca, inclusive no celular. E
  mantenha a troca curta, porque o React segura até o fim dela o que ainda está
  chegando.
- Quem pede menos movimento (`prefers-reduced-motion`) vê tudo parado e completo.

## Acessibilidade

- Área de toque de pelo menos 48 px (`min-h-12`).
- Tudo funciona por teclado, com foco visível e rótulo para leitor de tela. Ícone
  decorativo leva `aria-hidden`.
- Movimento automático respeita `prefers-reduced-motion` e pode ser pausado.

## Conferência visual

Mudou a interface? Confira em 320 px, 390 px, celular deitado e computador, de
1024×768 a 1920×953. Em notebook sobra pouca altura: confira também 1280×633.
`LIVE_MOCK=1 npm run dev:web` simula a transmissão, e
`MOCK_NOW="2026-12-31T23:30:00-03:00" npm run dev:web` simula uma data.

Os quadros do Instagram, do Maps e do YouTube podem aparecer encolhidos na
simulação de celular do Chrome. É um
[defeito do navegador](https://issues.chromium.org/issues/590532657), não do site:
não tente corrigir no código. No DevTools, use o tipo "Desktop (touch)".
