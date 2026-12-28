# Portal CEPL

Site da Comunidade Evangélica Palavra de Libertação. Desenhado primeiro para o
celular e preparado para um futuro app em React Native.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm test
npm run build
```

## Onde mudar o conteúdo

Tudo fica em [`core/content/`](core/content/). Não é preciso mexer nas telas.

| O quê                                                                     | Arquivo            |
| ------------------------------------------------------------------------- | ------------------ |
| Nome, endereço, telefones, e-mail, redes sociais e textos de "Quem somos" | `church.ts`        |
| Cultos da semana e eventos com data                                       | `agenda.ts`        |
| Fotos e vídeos da abertura                                                | `hero.ts`          |
| Passagens da Palavra do Dia                                               | `daily-words.json` |

Os itens marcados com `EXEMPLO` ainda não são reais. Troque antes de publicar.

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

| Variável                               | Para quê                                                                        |
| -------------------------------------- | ------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | Endereço público do site, usado nos links compartilhados. Na Vercel sai sozinho |
| `LIVE_MOCK=1`                          | Simula um culto ao vivo                                                         |
| `MOCK_NOW="2026-12-31T23:30:00-03:00"` | Simula uma data, para conferir agenda e Palavra do Dia                          |

## Como o código está dividido

```
core/          dados, regras e tokens visuais, sem Next nem HTML
components/    peças da interface do site
app/           páginas
lib/           o que roda no servidor: hora atual, live e notícias
```

`core/` vai virar um pacote compartilhado com o app. O ESLint bloqueia Next,
DOM e componentes do site lá dentro. As classes em `core/variants.ts` usam só o
que também existe no React Native.

As integrações da próxima fase entram em dois arquivos, sem mudar as telas:
`lib/live.ts` (YouTube) e `lib/news.ts` (RSS do Guiame). O envio direto do
pedido de oração entra em `components/forms/PrayerForm.tsx`.

## Créditos

Textos bíblicos da [Bíblia Livre](http://sites.google.com/site/biblialivre/),
de Diego Santos, Mario Sérgio e Marco Teles, sob licença
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br).
Notícias do portal [Guiame](https://guiame.com.br).
