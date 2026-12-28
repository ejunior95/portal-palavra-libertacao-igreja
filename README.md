# Portal CEPL

Site da Comunidade Evangélica Palavra de Libertação. Desenhado primeiro para o
celular e preparado para um futuro app em React Native.

Feito com Next.js 16, React 19, Tailwind CSS 4 e TypeScript.

## Como rodar

Precisa do [Node.js](https://nodejs.org) 24 (ou 22.12 em diante, na versão 22).

```bash
npm install
npm run dev      # http://localhost:3000
```

| Comando         | O que faz                                                     |
| --------------- | ------------------------------------------------------------- |
| `npm run lint`  | Procura erros e imports proibidos                             |
| `npm test`      | Roda os testes das regras em `core/`                          |
| `npm run build` | Gera a versão de produção. Precisa de internet para as fontes |
| `npm start`     | Abre a versão gerada pelo `build`                             |

## Páginas

| Endereço    | O que mostra                                                         |
| ----------- | -------------------------------------------------------------------- |
| `/`         | Abertura, Palavra do Dia, agenda, Instagram, notícias, oração e mapa |
| `/agenda`   | Cultos da semana e eventos especiais                                 |
| `/ao-vivo`  | Próximas transmissões e canal do YouTube                             |
| `/palavra`  | Passagem de hoje e dos 7 dias anteriores                             |
| `/noticias` | Notícias do mundo gospel                                             |
| `/oracao`   | Pedido de oração, enviado pelo WhatsApp ou e-mail de quem pede       |
| `/sobre`    | Quem somos                                                           |
| `/contato`  | Telefones, e-mail, mensagem e endereço                               |
| `/mais`     | Atalhos da aba "Mais", no celular                                    |

Por enquanto, o aviso "Ao vivo" não acende sozinho e as notícias só aparecem em
desenvolvimento. As duas integrações estão em [Próximas fases](#próximas-fases).

## Onde mudar o conteúdo

Tudo fica em [`core/content/`](core/content/). Não é preciso mexer nas telas.

| O quê                                                                     | Arquivo            |
| ------------------------------------------------------------------------- | ------------------ |
| Nome, endereço, telefones, e-mail, redes sociais e textos de "Quem somos" | `church.ts`        |
| Cultos da semana e eventos com data                                       | `agenda.ts`        |
| Fotos e vídeos da abertura                                                | `hero.ts`          |
| Passagens da Palavra do Dia                                               | `daily-words.json` |

- Eventos que já passaram somem sozinhos.
- Rede social sem perfil (`null`) fica escondida no site.
- Passagens novas precisam ser copiadas da Bíblia Livre, por causa da licença.

## Fotos e vídeos da abertura

Guarde os originais em `media/hero/`, que fica fora do git, e coloque as versões
prontas em `public/hero/`. Depois cadastre cada uma em `core/content/hero.ts`.

- Use mídia em pé, sem texto escrito na imagem. No celular, o nome da igreja
  cobre a metade de baixo: escolha cenas com o assunto na metade de cima.
- De 4 a 6 itens é o ideal.
- Só publique imagens de quem autorizou, principalmente crianças.

Fotos podem ir como estão. Vídeos precisam ser curtos, leves e sem som. Com o
[ffmpeg](https://ffmpeg.org) instalado (`sudo apt install ffmpeg`):

```bash
mkdir -p public/hero

# Vídeo: 12 segundos, 720 px de largura, sem áudio
ffmpeg -i media/hero/louvor.mp4 -t 12 -an -vf "scale=720:-2,fps=30" \
  -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart \
  public/hero/louvor.mp4

# Capa: o primeiro quadro do vídeo pronto
ffmpeg -i public/hero/louvor.mp4 -frames:v 1 -q:v 3 public/hero/louvor.jpg
```

Tente ficar abaixo de 3 MB por vídeo. Se passar, aumente o `-crf` para 30.

## Variáveis de ambiente

Nenhuma é obrigatória para desenvolver. Para usar, crie um arquivo `.env.local`,
que fica fora do git.

| Variável                               | Para quê                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | Endereço público do site, usado nos links compartilhados. Na Vercel sai sozinho |
| `LIVE_MOCK=1`                          | Simula um culto ao vivo                                                         |
| `MOCK_NOW="2026-12-31T23:30:00-03:00"` | Simula uma data, para conferir agenda e Palavra do Dia                          |

`LIVE_MOCK` e `MOCK_NOW` também funcionam em produção: não as defina no site
publicado. `NEXT_PUBLIC_SITE_URL` precisa existir na hora do `build`.

## Antes de publicar

- [ ] Trocar ou confirmar os itens marcados com `EXEMPLO` em `core/content/`:
      endereço, telefones, horários e quais cultos são transmitidos
- [ ] Confirmar a autorização de quem aparece nas fotos e nos vídeos
- [ ] Deixar os vídeos de `public/hero/` abaixo de 3 MB
- [ ] Pedir à liderança que revise as passagens da Palavra do Dia
- [ ] Definir `NEXT_PUBLIC_SITE_URL`, se a hospedagem não for a Vercel

## Como o código está dividido

```
core/          dados, regras e tokens visuais, sem Next nem HTML
components/    peças da interface do site
app/           páginas
lib/           o que roda no servidor: hora atual, live e notícias
docs/brand/    imagens de referência do logo
```

`core/` vai virar um pacote compartilhado com o app. O ESLint bloqueia Next,
DOM e componentes do site lá dentro. As classes em `core/variants.ts` usam só o
que também existe no React Native.

As convenções de código estão no [`AGENTS.md`](AGENTS.md). Valem para pessoas e
para agentes de IA (Claude Code, Cursor e Copilot).

## Próximas fases

A Fase 1, a interface completa com dados locais, está pronta. As próximas trocam
a origem dos dados sem refazer as telas.

| Fase           | O que entra                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------ |
| 2. Integrações | Live do YouTube, notícias do Guiame (com autorização deles), envio direto dos pedidos, Instagram |
| 3. Painel e IA | Edição do conteúdo sem mexer em código e escolha da passagem do dia por IA                       |
| 4. App         | Aplicativo em React Native, usando a pasta `core/`                                               |

## Créditos

Textos bíblicos da [Bíblia Livre](http://sites.google.com/site/biblialivre/),
de Diego Santos, Mario Sérgio e Marco Teles, sob licença
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br).
Notícias do portal [Guiame](https://guiame.com.br).
