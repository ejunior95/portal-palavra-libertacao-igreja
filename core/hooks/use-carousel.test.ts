import { describe, expect, it } from "vitest";
import { firstState, moveCarousel } from "./use-carousel";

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
