import type { HeroSlide } from "../types";

/**
 * Fotos e vídeos do carrossel de abertura, na ordem em que aparecem.
 * Coloque os arquivos em public/hero/. Sem nenhum item, o site mostra a arte
 * da marca. O README explica como preparar os vídeos.
 *
 * Prefira mídia em pé, sem texto escrito na imagem e com o assunto na metade
 * de cima: no celular, o nome da igreja cobre a metade de baixo.
 *
 * Exemplo:
 *   {
 *     kind: "image",
 *     src: "/hero/louvor.jpg",
 *     alt: "Igreja cantando de mãos levantadas durante o louvor",
 *     focal: "50% 30%",
 *   },
 *   {
 *     kind: "video",
 *     src: "/hero/batismo.mp4",
 *     poster: "/hero/batismo.jpg",
 *     alt: "Batismo nas águas",
 *   },
 */
export const heroSlides: HeroSlide[] = [];
