import { useCallback, useEffect, useReducer } from "react";

export type CarouselState = {
  index: number;
  /** Item que acabou de sair: fica por baixo enquanto o novo entra. */
  leaving: number | null;
  direction: "forward" | "back";
  /** Itens que já podem carregar: os vistos e o próximo da fila. */
  ready: ReadonlySet<number>;
};

export type CarouselMove =
  { type: "next" } | { type: "previous" } | { type: "goTo"; index: number };

const wrap = (index: number, count: number) => (index + count) % count;

export function firstState(count: number): CarouselState {
  return {
    index: 0,
    leaving: null,
    direction: "forward",
    ready: new Set([0, wrap(1, count)]),
  };
}

export function moveCarousel(
  state: CarouselState,
  move: CarouselMove,
  count: number,
): CarouselState {
  const target = {
    next: state.index + 1,
    previous: state.index - 1,
    goTo: move.type === "goTo" ? move.index : state.index,
  }[move.type];
  const index = wrap(target, count);
  if (index === state.index) return state;

  return {
    index,
    leaving: state.index,
    direction: target > state.index ? "forward" : "back",
    ready: new Set([...state.ready, index, wrap(index + 1, count)]),
  };
}

/**
 * Índice, avanço automático e carregamento sob demanda de um carrossel.
 * Não usa nada do navegador: serve no site e no React Native.
 *
 * `durations` traz quanto cada item fica na tela, em milissegundos.
 */
export function useCarousel(durations: readonly number[], playing: boolean) {
  const count = durations.length;
  const [state, move] = useReducer(
    (current: CarouselState, action: CarouselMove) =>
      moveCarousel(current, action, count),
    count,
    firstState,
  );

  const next = useCallback(() => move({ type: "next" }), []);
  const previous = useCallback(() => move({ type: "previous" }), []);
  const goTo = useCallback(
    (index: number) => move({ type: "goTo", index }),
    [],
  );

  const duration = durations[state.index];
  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = setTimeout(next, duration);
    return () => clearTimeout(timer);
  }, [playing, count, duration, state.index, next]);

  return { ...state, next, previous, goTo };
}
