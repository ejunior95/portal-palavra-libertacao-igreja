import { useEffect, type RefObject } from "react";

/**
 * Monta a animação no elemento. O GSAP desfaz sozinho o que ele mesmo mudou;
 * o resto, como ouvintes de eventos, se desfaz na função devolvida.
 */
export type Scene = (
  element: HTMLElement,
  gsap: typeof import("./gsap").gsap,
) => void | (() => void);

/** A condição da variante desktop:, de app/globals.css, para quem aceita movimento. */
export const desktopMotion =
  "(width >= 64rem) and (orientation: landscape) and (height >= 30rem) and (prefers-reduced-motion: no-preference)";

/**
 * Cena com GSAP, só no computador e para quem aceita movimento. Nos outros casos,
 * o GSAP nem é baixado. Declare a cena fora do componente: uma função nova a cada
 * renderização faria a animação recomeçar.
 */
export function useScene(ref: RefObject<HTMLElement | null>, scene: Scene) {
  // O Next guarda a página anterior montada e escondida: este efeito é desfeito
  // ao sair dela e refeito ao voltar.
  useEffect(() => {
    const query = window.matchMedia(desktopMotion);
    let media: gsap.MatchMedia | undefined;
    let loading = false;
    let left = false;

    function start() {
      if (loading || !query.matches) return;
      loading = true;
      import("./gsap").then(
        ({ gsap }) => {
          const element = ref.current;
          if (left || !element) return;
          media = gsap.matchMedia();
          media.add(desktopMotion, () => scene(element, gsap));
        },
        // Sem o GSAP a página continua inteira, só que parada.
        () => {
          loading = false;
        },
      );
    }

    start();
    query.addEventListener("change", start);
    return () => {
      left = true;
      query.removeEventListener("change", start);
      media?.revert();
    };
  }, [ref, scene]);
}
