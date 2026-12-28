<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Portal CEPL

Site da Comunidade Evangélica Palavra de Libertação. Next.js 16 (App Router),
React 19, Tailwind CSS 4, TypeScript e Vitest. O público chega pelo celular, e
parte do código vai ser reaproveitada num app em React Native.

Este arquivo é a fonte única das regras para agentes. O `CLAUDE.md` só o importa;
Cursor e Copilot o leem direto. Não copie as regras para outros arquivos.

## Comandos

```bash
npm run dev
npm run lint
npm test                                # todos os testes
npx vitest run core/agenda.test.ts      # um arquivo
npm run build                           # também confere os tipos
```

Antes de dizer que uma mudança está pronta, rode lint, testes e build.

## Onde cada coisa fica

| Pasta           | O que entra                                                        |
| --------------- | ------------------------------------------------------------------ |
| `core/content/` | Dados da igreja: contatos, agenda, carrossel, passagens            |
| `core/`         | Regras, tipos, links, navegação, tokens e variantes visuais        |
| `components/`   | Interface: `ui/` genérica, `sections/` das páginas, `layout/` fixa |
| `app/`          | Rotas. Compõem seções e definem `metadata`                         |
| `lib/`          | Servidor: hora atual, live, notícias e endereço do site            |

- `core/` vai virar um pacote do app. Não importe Next, `react-dom`, `app/`,
  `components/` nem `lib/`, e não use `window`, `document` ou `navigator`. O
  ESLint bloqueia. React puro (hooks) pode.
- Dentro de `core/`, use imports relativos. Fora dele, use `@/`.
- Regra de negócio nova vai para `core/`, com teste ao lado (`arquivo.test.ts`).
- Não escreva dados da igreja direto nas telas: leia de `core/content/`.
- Monte endereços externos com as funções de `core/links.ts`.

## Data e hora

- A hora atual vem só de `getNow()` (`lib/now.ts`), dentro de um componente
  assíncrono envolvido em `<Suspense>`. `new Date()` direto na tela quebra a
  página estática e ignora o `MOCK_NOW`.
- Funções de `core/` recebem `now` e `timeZone` por parâmetro. O fuso é
  `church.timeZone`, nunca o do servidor nem o do navegador.
- Dê ao `fallback` do `<Suspense>` uma altura parecida com a do conteúdo, para a
  página não pular.

## Componentes

- Prefira Server Components. Use `"use client"` só onde há interação.
- Com `cacheComponents`, o Next mantém a página anterior montada e escondida ao
  navegar. Vídeo, timer e formulário precisam ser parados ou limpos no retorno do
  efeito. Veja `SlideVideo` em `HeroCarousel.tsx` e o `PrayerForm.tsx`.
- Reaproveite `components/ui/` antes de criar peça nova. Para links que podem ser
  internos ou externos, use `SmartLink` ou `Button` com `href`.
- Ícone de menu novo entra em dois lugares: `IconName` em `core/navigation.ts` e o
  mapa em `components/ui/Icon.tsx`.
- Dado que ainda falta cadastrar: esconda o trecho em produção e avise com
  `SetupNote` em desenvolvimento.
- Imagem de um domínio novo precisa entrar em `images.remotePatterns`, no
  `next.config.ts`.

## Visual

- A paleta é fechada: só existem as cores de `core/theme.css` (`navy`, `blue`,
  `silver`, `gold`, `live`, branco e preto). `bg-red-500` e afins não geram nada.
- `live` é exclusiva do sinal "Ao vivo". Única exceção: erro de formulário.
- Azul-noite fica no carrossel, na Palavra do Dia, no topo das páginas e no
  rodapé. O resto é branco e prata.
- `core/variants.ts` só aceita classes que existem no React Native. `grid`,
  `hover:`, transições e `backdrop-blur` ficam no componente do site. `box` vai no
  contêiner e `label` no texto.
- Títulos usam `font-display` e os papéis de `text` em `core/variants.ts`.
- Todo bloco de fundo azul leva `data-surface="navy"`, que troca a cor do foco.
- O cabeçalho é transparente e as páginas começam por baixo dele. Toda página abre
  com `PageHeader` ou com um bloco azul que reserve `var(--header-h)` no topo.
- Variantes próprias, em `app/globals.css`: `on-air:` vale durante a transmissão e
  `short:` com o celular deitado.

## Acessibilidade

- Área de toque de pelo menos 48 px (`min-h-12`).
- Tudo funciona por teclado, com foco visível e rótulo para leitor de tela. Ícone
  decorativo leva `aria-hidden`.
- Movimento automático respeita `prefers-reduced-motion` e pode ser pausado.

## Conteúdo e privacidade

- Textos da interface e comentários em português do Brasil, em linguagem simples.
  Nomes no código em inglês. Comentários explicam o porquê, não o quê.
- **Versículos:** nunca escreva, complete nem parafraseie de memória. O texto vem
  da Bíblia Livre, e o crédito da licença (`bibleCredit`) continua na tela.
- **Pedido de oração é dado sensível (LGPD).** Não grave em banco, log, analytics
  nem no navegador. O formulário promete "O site não guarda nada".
- Não invente dados da igreja. O que não foi confirmado leva um comentário
  `EXEMPLO`; só o remova quando alguém da igreja confirmar.
- `core/content/news.sample.ts` só aparece em desenvolvimento. Não o publique.

## Fases

A Fase 1, a interface com dados locais, está pronta. As próximas trocam a origem
dos dados sem refazer telas. Não adiante uma fase sem que peçam.

- **Fase 2, integrações:** live do YouTube em `lib/live.ts`, RSS do Guiame em
  `lib/news.ts` (depende de autorização do portal), envio direto dos formulários em
  `components/forms/` e API do Instagram quando houver acesso à conta.
- **Fase 3, painel e IA:** edição do conteúdo num painel. A IA escolhe a passagem,
  mas o texto continua vindo de uma Bíblia.
- **Fase 4, app:** `core/` vira pacote usado pelo app em React Native.

## Conferência visual

Mudou a interface? Confira em 320 px, 390 px, celular deitado e desktop.
`LIVE_MOCK=1 npm run dev` simula a transmissão, e
`MOCK_NOW="2026-12-31T23:30:00-03:00" npm run dev` simula uma data.

Os quadros do Instagram, do Maps e do YouTube podem aparecer encolhidos na
simulação de celular do Chrome. É um
[defeito do navegador](https://issues.chromium.org/issues/590532657), não do site:
não tente corrigir no código. No DevTools, use o tipo "Desktop (touch)".
