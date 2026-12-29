import { describe, expect, it } from "vitest";
import {
  firstState,
  moveCarousel,
  type CarouselMove,
  type CarouselState,
} from "./use-carousel.ts";

const next = { type: "next" } as const;
const previous = { type: "previous" } as const;

describe("carrossel", () => {
  it("dá a volta nas duas pontas, mantendo a direção do gesto", () => {
    const last = moveCarousel(firstState(3), previous, 3);
    expect(last).toMatchObject({ index: 2, leaving: 0, direction: "back" });
    expect(moveCarousel(last, next, 3)).toMatchObject({
      index: 0,
      leaving: 2,
      direction: "forward",
    });
  });

  it("carrega só o que foi visto e o próximo", () => {
    const start = firstState(5);
    expect([...start.ready]).toEqual([0, 1]);
    const jumped = moveCarousel(start, { type: "goTo", index: 3 }, 5);
    expect([...jumped.ready].sort()).toEqual([0, 1, 3, 4]);
  });

  it("não se mexe quando há um item só ou o destino é o atual", () => {
    const single = firstState(1);
    expect(moveCarousel(single, next, 1)).toBe(single);
    const start = firstState(3);
    expect(moveCarousel(start, { type: "goTo", index: 0 }, 3)).toBe(start);
  });
});

/** Traduz os quartos de volta: -4, 0 e 4 são todos a frente. */
const places = (state: CarouselState) =>
  state.turns.map(
    (turn) => ["frente", "direita", "atrás", "esquerda"][((turn % 4) + 4) % 4],
  );

describe("roda do carrossel", () => {
  it("põe o atual na frente, com o próximo e o anterior dos lados", () => {
    expect(places(firstState(1))).toEqual(["frente"]);
    expect(places(firstState(2))).toEqual(["frente", "direita"]);
    expect(places(firstState(3))).toEqual(["frente", "direita", "esquerda"]);
    expect(places(firstState(5))).toEqual([
      "frente",
      "direita",
      "atrás",
      "atrás",
      "esquerda",
    ]);
  });

  it("gira todos para o mesmo lado, sem voltar pelo caminho longo", () => {
    let state = firstState(4);
    for (let step = 1; step <= 9; step++) {
      const before = state.turns;
      state = moveCarousel(state, next, 4);
      expect(state.turns).toEqual(before.map((turn) => turn - 1));
    }
    const back = moveCarousel(state, previous, 4);
    expect(back.turns).toEqual(state.turns.map((turn) => turn + 1));
  });

  it("com três itens, o da esquerda vai para a direita passando por trás", () => {
    const start = firstState(3);
    expect(start.turns[2]).toBe(-1);
    expect(moveCarousel(start, next, 3).turns[2]).toBe(-3);
  });

  it("acerta os lugares em qualquer sequência, sem girar mais que meia volta", () => {
    for (let count = 1; count <= 6; count++) {
      let state = firstState(count);
      for (let step = 0; step < 200; step++) {
        const jump = { type: "goTo", index: (step * 7) % count } as const;
        const moves: CarouselMove[] = [next, jump, next, previous, jump];
        const before = state;
        state = moveCarousel(state, moves[step % moves.length], count);

        const expected = Array<string>(count).fill("atrás");
        expected[(state.index + count - 1) % count] = "esquerda";
        expected[(state.index + 1) % count] = "direita";
        expected[state.index] = "frente";
        expect(places(state)).toEqual(expected);
        state.turns.forEach((turn, position) => {
          expect(Math.abs(turn - before.turns[position])).toBeLessThanOrEqual(
            2,
          );
        });
      }
    }
  });
});
