# Portal CEPL

Site, app e back da Comunidade Evangélica Palavra de Libertação, num repositório
só.

| Pasta                              | O que é                                                 | Feito com              | Onde é publicado  |
| ---------------------------------- | ------------------------------------------------------- | ---------------------- | ----------------- |
| [`web/`](web/README.md)            | Site                                                    | Next.js 16             | Vercel            |
| [`mobile/`](mobile/README.md)      | App                                                     | React Native, com Expo | Lojas, no futuro  |
| [`back/`](back/)                   | Back                                                    | NestJS 12              | Railway           |
| [`packages/core/`](packages/core/) | Dados da igreja, regras e cores que o site e o app usam | TypeScript             | Junto com os dois |

O site já tem todas as páginas. O app e o back são só o ponto de partida: uma
tela e uma rota.

Para mudar textos, agenda, fotos e contatos, veja o
[README do site](web/README.md#onde-mudar-o-conteúdo).

## Como rodar

Precisa do [Node.js](https://nodejs.org) 24. Com o nvm, `nvm install` pega a
versão certa.

```bash
npm install          # na raiz, vale para todos os projetos

npm run dev:web      # site em http://localhost:3000
npm run dev:back     # back em http://localhost:3001/health
npm run dev:mobile   # app: tecle w para abrir no navegador
```

Com o Node abaixo da 24.15, o `npm install` mostra avisos `EBADENGINE`. Pode
ignorar.

### Com Docker

| Comando                 | O que sobe                                                   |
| ----------------------- | ------------------------------------------------------------ |
| `npm run docker`        | Site (3000) e back (3001), recarregando ao salvar            |
| `npm run docker:mobile` | O mesmo, mais o app no navegador (http://localhost:8081)     |
| `npm run docker:prod`   | Site e back em versão de produção, como vão ficar publicados |

Para encerrar, use `Ctrl+C`. As imagens são refeitas sozinhas quando é preciso.

### Antes de enviar uma mudança

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Na raiz, esses comandos passam por todos os projetos. Para um só, acrescente
`-w web`, `-w mobile`, `-w back` ou `-w @cepl/core`. Pacotes também se instalam
assim: `npm install <pacote> -w back`. A exceção é o app, explicada no
[README dele](mobile/README.md).

## Ambientes

|      | Na máquina                     | Dev                       | Produção               |
| ---- | ------------------------------ | ------------------------- | ---------------------- |
| Site | `npm run dev:web` ou Docker    | Vercel, branch `develop`  | Vercel, branch `main`  |
| Back | `npm run dev:back` ou Docker   | Railway, branch `develop` | Railway, branch `main` |
| App  | `npm run dev:mobile` ou Docker | Celular, com o Expo Go    | Lojas, no futuro       |

O Railway publica o back com o mesmo [`back/Dockerfile`](back/Dockerfile) dos
testes locais. O do site serve só na máquina, porque a Vercel publica direto do
código. E app de loja não roda em contêiner: no Docker, ele abre no navegador.

## Como publicar

Nada foi publicado ainda. Os passos abaixo vêm da documentação da Vercel e do
Railway.

### Site, na Vercel

1. Em [vercel.com/new](https://vercel.com/new), importe este repositório.
2. Em **Root Directory**, escolha `web`. O resto ela detecta sozinha, inclusive o
   `packages/core`, que fica fora dessa pasta.
3. Em **Settings → Environment Variables**, confira se o acesso às variáveis do
   sistema está ligado. É assim que o site descobre o próprio endereço.

A `main` vira produção. As outras branches ganham um endereço de teste, e o da
`develop` serve de ambiente de dev. Antes de divulgar, passe pela
[lista do site](web/README.md#antes-de-publicar).

### Back, no Railway

1. Crie um projeto a partir deste repositório.
2. Em **Variables**, crie `RAILWAY_DOCKERFILE_PATH` com o valor
   `/back/Dockerfile`. A `PORT` ele define sozinho.
3. Em **Settings**:
   - **Root Directory**: vazio, porque o `package-lock.json` fica na raiz.
   - **Custom Start Command**: vazio, para valer o comando do `Dockerfile`. Se
     vier preenchido com `npm run start`, apague: ele chama o `nest`, que não vai
     para a imagem de produção, e o back não sobe.
   - **Watch Paths**: `/back/**` e `/package-lock.json`, para só publicar quando o
     back mudar.
   - **Healthcheck Path**: `/health`. A versão nova só entra no ar depois de
     responder ali.
   - **Networking**: gere um domínio.
4. Para o ambiente de dev, duplique o ambiente e troque a branch para `develop`.

Configure pelo painel: serviços novos não aceitam mais o `railway.json`.

### App, nas lojas

O caminho está no [README do app](mobile/README.md#até-as-lojas).

## Próximas fases

A Fase 1, o site completo com dados locais, está pronta. As próximas trocam a
origem dos dados sem refazer as telas.

| Fase           | O que entra                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------ |
| 2. Integrações | Live do YouTube, notícias do Guiame (com autorização deles), envio direto dos pedidos, Instagram |
| 3. Painel e IA | Edição do conteúdo sem mexer em código e escolha da passagem do dia por IA                       |
| 4. App         | As telas do app, com as mesmas abas e cores do site                                              |

As convenções de código estão nos arquivos `AGENTS.md`, um na [raiz](AGENTS.md) e
um em cada projeto. Valem para pessoas e para agentes de IA (Claude Code, Cursor e
Copilot).

## Créditos

Textos bíblicos da [Bíblia Livre](http://sites.google.com/site/biblialivre/),
de Diego Santos, Mario Sérgio e Marco Teles, sob licença
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br).
Notícias do portal [Guiame](https://guiame.com.br).
