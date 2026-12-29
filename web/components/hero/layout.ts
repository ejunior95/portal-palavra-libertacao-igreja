/**
 * Moldura compartilhada pelo carrossel e pela arte da marca.
 *
 * Ocupa a tela inteira, descontando a faixa "Ao vivo" e a barra de abas. O que
 * decide o desenho é a orientação da tela, não a largura: em pé, a mídia ocupa
 * tudo e o texto fica sobre ela; deitada, a mídia ganha um painel ao lado. No
 * computador, o painel do carrossel vira um palco com três mídias inteiras.
 */
export const heroSection =
  "@container relative isolate overflow-hidden bg-navy-950 text-white [--hero-h:max(calc(100svh-var(--live-h)-var(--tabbar-h)-env(safe-area-inset-bottom)),26rem)] short:[--hero-h:max(calc(100svh-var(--live-h)-var(--tabbar-h)-env(safe-area-inset-bottom)),17rem)]";

/** Texto e controles. À esquerda, alinha com o logo do cabeçalho. */
export const heroCopy =
  "relative z-10 flex flex-col justify-end px-5 pt-[calc(var(--header-h)+1rem)] pb-4 md:px-8 md:pb-8 landscape:justify-center landscape:pr-6 landscape:pl-[max(2rem,calc((100cqw-80rem)/2+2rem))] xl:landscape:pr-10 short:pt-(--header-h) short:pb-1";
