# Site

Site da Comunidade Evangélica Palavra de Libertação, desenhado primeiro para o
celular. Feito com Next.js 16, React 19, Tailwind CSS 4 e TypeScript.

## Como rodar

Os comandos rodam na raiz do repositório. O que precisa estar instalado está no
[README da raiz](../README.md#como-rodar).

| Comando                  | O que faz                                                     |
| ------------------------ | ------------------------------------------------------------- |
| `npm run dev:web`        | Abre em http://localhost:3000, recarregando ao salvar         |
| `npm run lint -w web`    | Procura erros                                                 |
| `npm test -w @cepl/core` | Roda os testes das regras, que ficam em `packages/core/`      |
| `npm run build -w web`   | Gera a versão de produção. Precisa de internet para as fontes |
| `npm start -w web`       | Abre a versão gerada pelo `build`                             |

## Páginas

| Endereço           | O que mostra                                                                 |
| ------------------ | ---------------------------------------------------------------------------- |
| `/`                | Abertura, Palavra do Dia, agenda, louvor, Instagram, notícias, oração e mapa |
| `/agenda`          | Cultos da semana e eventos especiais                                         |
| `/ao-vivo`         | Próximas transmissões e canal do YouTube                                     |
| `/palavra`         | Passagem de hoje e dos 7 dias anteriores                                     |
| `/biblia`          | Escolha de livro, capítulo e versículo                                       |
| `/biblia/joao/3`   | Um capítulo. Com `#v16` no fim, abre naquele versículo                       |
| `/louvor`          | Canção do próximo culto, próximas datas e repertório                         |
| `/louvor/<canção>` | Letra de uma canção e modo Cantar, em tela cheia                             |
| `/noticias`        | Notícias do mundo gospel                                                     |
| `/oracao`          | Pedido de oração, enviado pelo WhatsApp ou e-mail de quem pede               |
| `/sobre`           | Quem somos                                                                   |
| `/contato`         | Telefones, e-mail, mensagem e endereço                                       |
| `/mais`            | Atalhos da aba "Mais", no celular                                            |

Por enquanto, o aviso "Ao vivo" não acende sozinho e as notícias só aparecem em
desenvolvimento. As duas integrações estão nas
[próximas fases](../README.md#próximas-fases).

## Onde mudar o conteúdo

Tudo fica em [`packages/core/content/`](../packages/core/content/), porque o app usa
os mesmos dados. Não é preciso mexer nas telas.

| O quê                                                                     | Arquivo            |
| ------------------------------------------------------------------------- | ------------------ |
| Nome, endereço, telefones, e-mail, redes sociais e textos de "Quem somos" | `church.ts`        |
| Cultos da semana e eventos com data                                       | `agenda.ts`        |
| Fotos e vídeos da abertura                                                | `hero.ts`          |
| Passagens da Palavra do Dia                                               | `daily-words.json` |
| Endereço da planilha de louvor                                            | `worship.ts`       |

- Eventos que já passaram somem sozinhos.
- Rede social sem perfil (`null`) fica escondida no site.
- Para incluir uma passagem na Palavra do Dia, escreva só a referência, com o texto
  vazio (`"text": ""`), e rode `node packages/core/scripts/import-bible.ts`. Ele busca
  o texto na Bíblia Livre.

## Planilha de louvor

A canção de cada culto fica numa planilha do Google. Quem cuida do louvor preenche data,
título e autor, e o site busca a letra sozinho. A mudança aparece em cerca de 5 minutos,
sem publicar nada.

### Como montar

1. Crie uma planilha com uma aba só e estes nomes na primeira linha:

   | Data       | Título        | Autor (quem gravou) | Letra | Vídeo |
   | ---------- | ------------- | ------------------- | ----- | ----- |
   | 03/01/2027 | Lugar Secreto | Gabriela Rocha      |       |       |

   Letra e Vídeo são opcionais. Selecione a coluna Data e use **Formatar → Número →
   Data**.

2. Em **Compartilhar**, mude o acesso geral para **Qualquer pessoa com o link** e
   **Leitor**. Quem tem o link lê tudo: não ponha telefone nem outro dado pessoal.
3. Copie do endereço da planilha o código entre `/d/` e `/edit` e o número depois de
   `gid=`. Ponha os dois em `packages/core/content/worship.ts`:

   ```ts
   export const worshipSheet: WorshipSheet | null = {
     id: "código da planilha",
     tab: "número da aba",
   };
   ```

### Como preencher

- **Data:** dia, mês e ano, com uma linha por culto. O horário vem da agenda do site.
  Sem data, a canção aparece só no repertório.
- **Autor:** quem gravou a versão que vocês cantam, não o compositor. É com ele e o
  título que o site confere se achou a canção certa. Sem autor, não há busca.
- **Canção repetida:** escreva o mesmo título na data nova. Letra e vídeo não precisam
  ir de novo.
- **Vídeo:** só link do YouTube.

### De onde vem a letra

Com a coluna Letra vazia, o site procura no [LRCLIB](https://lrclib.net), uma base
aberta em que qualquer pessoa envia letras. Por isso, **leia a letra no site antes do
culto**. Se ela estiver errada, for de outra versão ou não aparecer, cole a certa na
coluna Letra: a da planilha sempre vale mais.

- Dê dois cliques na célula antes de colar. Sem isso, a letra se espalha pelas linhas de
  baixo e cai nas outras canções.
- A linha em branco separa as estrofes. "Refrão", "Ponte" e "Verso 2", sozinhos numa
  linha, viram título. Só "Refrão", sem letra embaixo, repete o refrão.
- Letra achada fica guardada por um mês. A que não foi achada é procurada de novo a cada
  hora.
- Estar no LRCLIB não é autorização: confirme com o autor ou a editora se a letra pode
  ser publicada.

## Fotos e vídeos da abertura

Guarde os originais em `web/media/hero/`, que fica fora do git, e coloque as versões
prontas em `web/public/hero/`. Depois cadastre cada uma em
`packages/core/content/hero.ts`.

- Use mídia em pé, sem texto escrito na imagem. No celular, o nome da igreja
  cobre a metade de baixo: escolha cenas com o assunto na metade de cima.
- No computador, a mídia aparece inteira. Se ela não for 9 / 16, o formato dos
  Reels, informe em `ratio` a largura dividida pela altura, como `ratio: 3 / 4`.
- De 4 a 6 itens é o ideal.
- Só publique imagens de quem autorizou, principalmente crianças.

Fotos podem ir como estão. Vídeos precisam ser curtos, leves e sem som. Com o
[ffmpeg](https://ffmpeg.org) instalado (`sudo apt install ffmpeg`), dentro de `web/`:

```bash
mkdir -p public/hero

# Vídeo: 15 segundos a partir de 4,5 s, 720 px de largura, sem áudio
ffmpeg -ss 4.5 -i media/hero/louvor.mp4 -t 15 -an -vf "scale=720:-2,fps=30" \
  -c:v libx264 -crf 27 -preset slow -pix_fmt yuv420p -movflags +faststart \
  public/hero/louvor.mp4

# Capa: o primeiro quadro do vídeo pronto
ffmpeg -i public/hero/louvor.mp4 -frames:v 1 -q:v 3 public/hero/louvor.jpg
```

Tente ficar abaixo de 3 MB por vídeo. Se passar, aumente o `-crf` para 30. O
carrossel mostra no máximo 15 segundos de cada um. Comece (`-ss`) num quadro bonito,
porque ele vira a capa.

Trocou uma imagem sem mudar o nome e a antiga continua aparecendo? O Next guarda uma
cópia por algumas horas: apague a pasta `web/.next` e rode de novo.

## Variáveis de ambiente

Nenhuma é obrigatória para desenvolver. Escreva antes do comando, como em
`LIVE_MOCK=1 npm run dev:web`, ou guarde em `web/.env.local`, que fica fora do git.
As duas de simulação também valem antes de `npm run docker`.

| Variável                               | Para quê                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------- |
| `BACK_URL`                             | Endereço do back. Na máquina já vale `http://localhost:3001`                    |
| `NEXT_PUBLIC_SITE_URL`                 | Endereço público do site, usado nos links compartilhados. Na Vercel sai sozinho |
| `LIVE_MOCK=1`                          | Simula um culto ao vivo                                                         |
| `MOCK_NOW="2026-12-31T23:30:00-03:00"` | Simula uma data, para conferir agenda e Palavra do Dia                          |

`LIVE_MOCK` e `MOCK_NOW` também funcionam em produção: não as defina no site
publicado. `BACK_URL`, `NEXT_PUBLIC_SITE_URL` e `LIVE_MOCK` são lidas na hora do
`build`.

## Antes de publicar

- [ ] Trocar ou confirmar os itens marcados com `EXEMPLO` em
      `packages/core/content/`: endereço, telefones, horários e quais cultos são
      transmitidos
- [ ] Confirmar a autorização de quem aparece nas fotos e nos vídeos
- [x] Deixar os vídeos de `web/public/hero/` abaixo de 3 MB
- [ ] Pedir à liderança que revise as passagens da Palavra do Dia
- [ ] Pedir à liderança que leia algumas explicações da IA, em `/biblia`
- [ ] Preencher a planilha de louvor e o endereço dela em `worship.ts`
- [ ] Definir `NEXT_PUBLIC_SITE_URL`, se a hospedagem não for a Vercel

## Como o código está dividido

```
app/           páginas
components/    peças da interface
lib/           o que roda no servidor: hora atual, live, notícias e louvor
public/        imagens e vídeos publicados
docs/brand/    imagens de referência do logo
```

Os dados, as regras e as cores ficam em `packages/core/`. As convenções de código
estão no [`AGENTS.md`](AGENTS.md) desta pasta e no [da raiz](../AGENTS.md).
