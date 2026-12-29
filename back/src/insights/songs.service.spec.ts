import { SongsService } from "./songs.service.js";

vi.mock("@cepl/core/content/worship", () => ({
  worshipSheet: { id: "abc", songsTab: "0", scheduleTab: "7" },
}));

const MINUTE = 60_000;
const sheet = (url: string) =>
  new Response(
    url.endsWith("gid=0") ? "Título,Letra\nSanto,Linha" : "Data,Canção",
    {
      headers: { "content-type": "text/csv; charset=utf-8" },
    },
  );

describe("SongsService", () => {
  const google = vi.fn(async (url: string) => sheet(url));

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
    // Uma leitura são duas abas.
    expect(google).toHaveBeenCalledTimes(2);

    vi.advanceTimersByTime(6 * MINUTE);
    expect(await songs.find("santo")).toMatchObject({ title: "Santo" });
    expect(google).toHaveBeenCalledTimes(4);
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
