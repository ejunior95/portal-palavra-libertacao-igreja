import { afterEach, describe, expect, it, vi } from "vitest";
import { findLyrics } from "./lyrics.ts";

const song = { title: "Ele é Fiel", author: "Fulana" };
const recording = (
  plainLyrics: string | null,
  trackName = song.title,
  artistName = song.author,
) => ({ trackName, artistName, plainLyrics });

describe("findLyrics", () => {
  const answer = (body: unknown, status = 200) => {
    const lrclib = vi.fn<(url: string) => Promise<Response>>(async () =>
      Response.json(body, { status }),
    );
    vi.stubGlobal("fetch", lrclib);
    return lrclib;
  };

  afterEach(() => vi.unstubAllGlobals());

  it("busca por título e autor e separa as estrofes", async () => {
    const lrclib = answer([recording("Linha um\nLinha dois\n\nLinha três")]);
    expect(await findLyrics(song)).toEqual([
      { lines: ["Linha um", "Linha dois"] },
      { lines: ["Linha três"] },
    ]);
    expect(lrclib.mock.calls[0][0]).toBe(
      "https://lrclib.net/api/search?track_name=Ele%20%C3%A9%20Fiel&artist_name=Fulana",
    );
  });

  it("recusa outra canção, outra língua e outro autor", async () => {
    answer([
      recording("a", "Ele é Fiel / Pai Nosso"),
      recording("b", "Ele é Fiel - Español"),
      recording("c", "Ele é Fiel", "Fulana de Tal"),
      recording(null),
      recording("  "),
    ]);
    expect(await findLyrics(song)).toEqual([]);
  });

  it.each([
    ["ELE E FIEL (Ao Vivo)", "fulana"],
    ["Ele é Fiel - Live 2020", "Fulana"],
    ["Ele é Fiel", "Sicrano, Fulana"],
    ["Ele é Fiel", "Fulana feat. Sicrano"],
  ])("aceita a gravação %s, de %s", async (title, artist) => {
    answer([recording("Linha", title, artist)]);
    expect(await findLyrics(song)).toEqual([{ lines: ["Linha"] }]);
  });

  it("fica com a versão mais repetida", async () => {
    answer([recording("Errada"), recording("Certa"), recording("certa")]);
    expect(await findLyrics(song)).toEqual([{ lines: ["Certa"] }]);
  });

  it("prefere a que separa as estrofes, mesmo menos repetida", async () => {
    answer([
      recording("Um\nDois"),
      recording("Um\nDois"),
      recording("Um\n\nDois"),
    ]);
    expect(await findLyrics(song)).toEqual([
      { lines: ["Um"] },
      { lines: ["Dois"] },
    ]);
  });

  it("não busca sem o autor, porque não daria para conferir", async () => {
    const lrclib = answer([recording("Linha")]);
    expect(await findLyrics({ title: song.title })).toEqual([]);
    expect(lrclib).not.toHaveBeenCalled();
  });

  it("dá erro quando a base está fora do ar", async () => {
    answer({}, 503);
    await expect(findLyrics(song)).rejects.toThrow("503");
  });
});
