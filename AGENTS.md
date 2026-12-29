# Portal CEPL

Monorepo da Comunidade Evangélica Palavra de Libertação, com workspaces do npm,
Node 24 e TypeScript.

| Pasta            | O que é                                                          |
| ---------------- | ---------------------------------------------------------------- |
| `web/`           | Site em Next.js 16                                               |
| `mobile/`        | App em React Native, com Expo 58                                 |
| `back/`          | Back em NestJS 12                                                |
| `packages/core/` | `@cepl/core`: dados da igreja, regras e cores que os outros usam |

Aqui ficam as regras que valem para todos. Antes de mexer num projeto, leia também
o `AGENTS.md` da pasta dele. Esses arquivos são a fonte única das regras para
agentes: os `CLAUDE.md` só os importam; Cursor e Copilot os leem direto. Não copie
regras de um para outro.

## Comandos

Rodam na raiz e passam por todos os projetos. Com `-w web`, `-w mobile`, `-w back`
ou `-w @cepl/core`, por um só.

```bash
npm install                       # sempre na raiz: há um package-lock.json só
npm run dev:web                   # ou dev:back, dev:mobile
npm run docker                    # site e back em contêineres
npm run lint
npm run typecheck
npm test
npm test -w @cepl/core -- agenda  # só os arquivos de teste com esse nome
npm run build
```

Antes de dizer que uma mudança está pronta, rode lint, typecheck, testes e build.

## `packages/core`

| O quê            | O que entra                                             |
| ---------------- | ------------------------------------------------------- |
| `content/`       | Dados da igreja: contatos, agenda, carrossel, passagens |
| `content/bible/` | Texto da Bíblia, gerado por script                      |
| `*.ts`           | Regras, tipos, links, navegação e variantes visuais     |
| `theme.css`      | Cores e cantos arredondados                             |

- É lido direto em TypeScript, sem build: `@cepl/core/agenda` é o arquivo
  `packages/core/agenda.ts`.
- Roda no site, no app e no back. Não importe Next, `react-dom`, `react-native`,
  Expo nem nada de `web/`, `mobile/` ou `back/`, e não use `window`, `document` ou
  `navigator`. O ESLint bloqueia. React puro (hooks) pode.
- Dentro dele, use imports relativos terminados em `.ts`, porque no back quem lê
  estes arquivos é o próprio Node. JSON leva `with { type: "json" }`.
- Não edite `content/bible/` à mão. Só o
  `node packages/core/scripts/import-bible.ts` escreve ali, e ele também preenche o
  texto da Palavra do Dia.
- São 4,5 MB de Bíblia: `bible-text.ts` só pode ser lido no servidor. Componente
  de cliente usa `bible.ts`, que tem as referências e não carrega o texto.
- Regra de negócio nova vai para lá, com teste ao lado (`arquivo.test.ts`).
- Não escreva dados da igreja direto nas telas: leia de `content/`.
- Monte endereços externos com as funções de `links.ts`.
- As funções recebem `now` e `timeZone` por parâmetro. O fuso é `church.timeZone`,
  nunca o do servidor nem o do aparelho.
- A paleta é fechada: só existem as cores de `theme.css` (`navy`, `blue`, `silver`,
  `gold`, `live`, branco e preto). `live` é exclusiva do sinal "Ao vivo". Única
  exceção: erro de formulário.
- `variants.ts` só aceita classes que existem no React Native. `grid`, `hover:`,
  transições e `backdrop-blur` ficam no componente do site. `box` vai no contêiner
  e `label` no texto.

## Conteúdo e privacidade

- Textos da interface e comentários em português do Brasil, em linguagem simples.
  Nomes no código em inglês. Comentários explicam o porquê, não o quê.
- **Versículos:** nunca escreva, complete nem parafraseie de memória. O texto vem
  da Bíblia Livre, e o crédito da licença (`bibleCredit`) continua na tela.
- **IA:** escreve só a explicação, sempre com o aviso de que foi ela. Versículo e
  letra de música nunca vêm do modelo: dele aproveitamos as referências, o código
  confere cada uma e busca o texto na nossa Bíblia. Nenhum dado pessoal vai para
  ela.
- **Letra de música:** vem da planilha de louvor ou, se faltar nela, do LRCLIB, e só
  quando título e autor batem.
- **Pedido de oração é dado sensível (LGPD).** Não grave em banco, log, analytics
  nem no navegador ou no aparelho. O formulário promete "O site não guarda nada".
- Não invente dados da igreja. O que não foi confirmado leva um comentário
  `EXEMPLO`; só o remova quando alguém da igreja confirmar.
- `packages/core/content/news.sample.ts` só aparece em desenvolvimento. Não o
  publique.

## Docker

- Cada projeto tem o seu `Dockerfile`, e o contexto é sempre a raiz. Quando um
  projeto passar a ler outra pasta, inclua-a no `Dockerfile` e, para recarregar ao
  salvar, no `watch` do `compose.yaml`.
- O `compose.yaml` é o ambiente local. O `compose.prod.yaml` testa na máquina a
  versão de produção. Quem publica é a Vercel (site) e o Railway (back).

## Fases

A Fase 1, o site com dados locais, está pronta, e já entraram a Bíblia digital, as
explicações da IA e o Cante com Expressão de Louvor. As próximas trocam a origem dos
dados sem refazer telas. Não adiante uma fase sem que peçam.

- **Fase 2, integrações:** live do YouTube em `web/lib/live.ts`, RSS do Guiame em
  `web/lib/news.ts` (depende de autorização do portal), envio direto dos formulários
  em `web/components/forms/` e API do Instagram quando houver acesso à conta.
- **Fase 3, painel:** edição do conteúdo num painel, no lugar da planilha de louvor e
  dos arquivos de `content/`. A IA passa a escolher a passagem do dia, mas o texto
  continua vindo da Bíblia.
- **Fase 4, app:** as cinco abas do site em `mobile/`, com as cores de `theme.css`
  aplicadas pelo Uniwind.
