import { SongsService } from "./songs.service.js";

vi.mock("@cepl/core/content/worship", () => ({
  worshipSheet: { id: "abc", tab: "0" },
}));

const MINUTE = 60_000;
const sheet = () =>
  new Response(
    "Data,Título,Autor,Letra\n,Santo,Fulana,Linha\n,Sem letra,Fulana,",
    { headers: { "content-type": "text/csv; charset=utf-8" } },
  );
const lrclib = () =>
  Response.json([
    { trackName: "Sem letra", artistName: "Fulana", plainLyrics: "Achada" },
  ]);

describe("SongsService", () => {
  const google = vi.fn(async (url: string) =>
    url.startsWith("https://lrclib.net/") ? lrclib() : sheet(),
  );

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", google);
    google.mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("lê a planilha uma vez a cada cinco minutos", async () => {
    const songs = new SongsService();
    await Promise.all([songs.find("santo"), songs.find("outra")]);
    await songs.find("santo");
    expect(google).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(6 * MINUTE);
    expect(await songs.find("santo")).toMatchObject({ title: "Santo" });
    expect(google).toHaveBeenCalledTimes(2);
  });

  it("busca uma vez só a letra que falta na planilha", async () => {
    const songs = new SongsService();
    await songs.find("sem-letra");
    expect(await songs.find("sem-letra")).toMatchObject({
      stanzas: [{ lines: ["Achada"] }],
    });
    // A planilha e uma busca.
    expect(google).toHaveBeenCalledTimes(2);
  });

  it("devolve a canção sem letra quando a busca falha", async () => {
    const songs = new SongsService();
    const warn = vi.spyOn(songs["logger"], "warn").mockReturnValue();
    await songs.find("santo");
    google.mockRejectedValueOnce(new Error("LRCLIB fora do ar"));

    expect(await songs.find("sem-letra")).toMatchObject({ stanzas: [] });
    expect(warn).toHaveBeenCalled();
  });

  it("fica com a última leitura boa quando a planilha falha", async () => {
    const songs = new SongsService();
    const warn = vi.spyOn(songs["logger"], "warn").mockReturnValue();
    await songs.find("santo");

    vi.advanceTimersByTime(6 * MINUTE);
    google.mockRejectedValueOnce(new Error("Google fora do ar"));

    expect(await songs.find("santo")).toMatchObject({ title: "Santo" });
    expect(warn).toHaveBeenCalled();
  });
});
