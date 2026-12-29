import { useCallback, useEffect, useReducer } from "react";

export type CarouselState = {
  index: number;
  /** Item que acabou de sair: fica por baixo enquanto o novo entra. */
  leaving: number | null;
  direction: "forward" | "back";
  /** Itens que já podem carregar: os vistos e o próximo da fila. */
  ready: ReadonlySet<number>;
  /**
   * Lugar de cada item numa roda vista de frente, em quartos de volta: 0 é a
   * frente, 1 a direita, 2 atrás e -1 a esquerda. O número só soma ou subtrai,
   * nunca volta ao começo (3 também é a esquerda): assim quem anima de um valor
   * ao outro gira sempre pelo lado certo.
   */
  turns: readonly number[];
};

export type CarouselMove =
  { type: "next" } | { type: "previous" } | { type: "goTo"; index: number };

const wrap = (index: number, count: number) => (index + count) % count;

/** Lugar na roda, de 0 a 3, de quem está em `position` com `index` na frente. */
function placeOf(position: number, index: number, count: number) {
  const ahead = wrap(position - index, count);
  if (ahead <= 1) return ahead;
  return ahead === count - 1 ? 3 : 2;
}

/** Gira pelo caminho mais curto. No empate, segue o sentido do movimento. */
function turnTo(turn: number, place: number, direction: "forward" | "back") {
  const quarters = (((place - turn) % 4) + 4) % 4;
  if (quarters === 2) return turn + (direction === "forward" ? -2 : 2);
  return turn + (quarters === 3 ? -1 : quarters);
}

export function firstState(count: number): CarouselState {
  return {
    index: 0,
    leaving: null,
    direction: "forward",
    ready: new Set([0, wrap(1, count)]),
    turns: Array.from({ length: count }, (_, position) =>
      turnTo(0, placeOf(position, 0, count), "back"),
    ),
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

  const direction = target > state.index ? "forward" : "back";
  return {
    index,
    leaving: state.index,
    direction,
    ready: new Set([...state.ready, index, wrap(index + 1, count)]),
    turns: state.turns.map((turn, position) =>
      turnTo(turn, placeOf(position, index, count), direction),
    ),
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
