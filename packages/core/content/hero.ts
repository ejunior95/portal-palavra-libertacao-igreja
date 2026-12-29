import type { HeroSlide } from "../types.ts";

/**
 * Fotos e vídeos do carrossel de abertura, na ordem em que aparecem.
 * Coloque os arquivos em web/public/hero/. Sem nenhum item, o site mostra a arte
 * da marca. O README do site explica como preparar os vídeos.
 *
 * Prefira mídia em pé, sem texto escrito na imagem e com o assunto na metade
 * de cima: no celular, o nome da igreja cobre a metade de baixo.
 *
 * No computador a mídia aparece inteira. Para isso, informe em `ratio` a largura
 * dividida pela altura. Só não precisa quando é 9 / 16, o formato dos Reels.
 *
 * Exemplo:
 *   {
 *     kind: "image",
 *     src: "/hero/louvor.jpg",
 *     alt: "Igreja cantando de mãos levantadas durante o louvor",
 *     focal: "50% 30%",
 *     ratio: 3 / 4,
 *   },
 *   {
 *     kind: "video",
 *     src: "/hero/batismo.mp4",
 *     poster: "/hero/batismo.jpg",
 *     alt: "Batismo nas águas",
 *   },
 */
export const heroSlides: HeroSlide[] = [
  {
    kind: "image",
    src: "/hero/especial-natal.jpg",
    alt: "Imagem de comemoração do culto especial de Natal da igreja",
    focal: "50% 30%",
    ratio: 1152 / 1376,
  },
  {
    kind: "video",
    src: "/hero/louvor.mp4",
    poster: "/hero/louvor.jpg",
    alt: "Culto de louvor com a igreja cantando de mãos levantadas",
  },
  {
    kind: "image",
    src: "/hero/pastor-oracao.jpg",
    alt: "Pastor orando em pé durante o culto",
    focal: "50% 30%",
    ratio: 3 / 4,
  },
  {
    kind: "video",
    src: "/hero/maos.mp4",
    poster: "/hero/maos.jpg",
    alt: "Compilado de fotos com as mãos dos membros da igreja",
  },
];
