import { afterEach, describe, expect, it, vi } from "vitest";
import { church } from "./content/church.ts";
import type { SpecialEvent, WeeklyService } from "./types.ts";
import {
  parseLyrics,
  parseWorship,
  readWorship,
  upcomingSongs,
} from "./worship.ts";

const { timeZone } = church;

describe("parseWorship", () => {
  it("liga cada data à canção da mesma linha", () => {
    const csv = `Data,Título,Autor (quem gravou)
3/1/2027,Ele é Fiel,Fulana
06/01/2027,Outra,Sicrano`;
    expect(parseWorship(csv)).toEqual({
      songs: [
        {
          id: "ele-e-fiel",
          title: "Ele é Fiel",
          author: "Fulana",
          stanzas: [],
        },
        { id: "outra", title: "Outra", author: "Sicrano", stanzas: [] },
      ],
      schedule: [
        { date: "2027-01-03", title: "Ele é Fiel", songId: "ele-e-fiel" },
        { date: "2027-01-06", title: "Outra", songId: "outra" },
      ],
    });
  });

  it("lê letra com vírgula, aspas e quebra de linha", () => {
    const csv = [
      "Data,Título,Autor,Letra,Vídeo",
      '03/01/2027,"Rei, meu Rei",Fulano,"Linha um, com vírgula',
      'Ele diz ""vem""',
      "",
      'Outra estrofe",https://youtu.be/abc123',
    ].join("\r\n");
    expect(parseWorship(csv).songs).toEqual([
      {
        id: "rei-meu-rei",
        title: "Rei, meu Rei",
        author: "Fulano",
        stanzas: [
          { lines: ["Linha um, com vírgula", 'Ele diz "vem"'] },
          { lines: ["Outra estrofe"] },
        ],
        videoUrl: "https://youtu.be/abc123",
      },
    ]);
  });

  it("junta a canção que volta em outro culto, mesmo preenchida pela metade", () => {
    const csv = `Data,Título,Autor,Letra
03/01/2027,Ele é Fiel,Fulana,
10/01/2027,ele e fiel,,Linha`;
    const { songs, schedule } = parseWorship(csv);
    expect(songs).toEqual([
      expect.objectContaining({
        title: "Ele é Fiel",
        author: "Fulana",
        stanzas: [{ lines: ["Linha"] }],
      }),
    ]);
    expect(schedule.map(({ songId }) => songId)).toEqual([
      "ele-e-fiel",
      "ele-e-fiel",
    ]);
  });

  it("separa títulos iguais de autores diferentes", () => {
    const csv = `Data,Título,Autor
03/01/2027,Santo,Fulana
10/01/2027,Santo,Sicrano
17/01/2027,!!!,Sicrano`;
    const { songs, schedule } = parseWorship(csv);
    expect(songs.map(({ id }) => id)).toEqual(["santo", "santo-2", "cancao"]);
    expect(schedule[1].songId).toBe("santo-2");
  });

  it("junta a letra espalhada em várias linhas da planilha", () => {
    const csv = `Data,Título,Letra
03/01/2027,Primeira,Linha um
,,Linha dois
,,
,,Linha três
10/01/2027,,
,,Solta
17/01/2027,Segunda,Outra letra
,,`;
    const [first, second] = parseWorship(csv).songs;
    expect(first.stanzas).toEqual([
      { lines: ["Linha um", "Linha dois"] },
      { lines: ["Linha três"] },
    ]);
    expect(second.stanzas).toEqual([{ lines: ["Outra letra"] }]);
  });

  it("acha as colunas em qualquer ordem, com um título em cima", () => {
    const csv = `Louvor 2027,,,
Autores,titulo,DATA do culto
Fulano e Sicrano,Canção,03/01/2027`;
    expect(parseWorship(csv)).toMatchObject({
      songs: [{ title: "Canção", author: "Fulano e Sicrano" }],
      schedule: [{ date: "2027-01-03" }],
    });
  });

  it("deixa só no repertório a canção sem data válida", () => {
    const csv = `Data,Título
31/02/2027,A
03/01,B
10/13/2027,C
,D
10/01/2027,`;
    const { songs, schedule } = parseWorship(csv);
    expect(songs.map(({ title }) => title)).toEqual(["A", "B", "C", "D"]);
    expect(schedule).toEqual([]);
  });

  it("só aceita vídeo do YouTube", () => {
    const videos = [
      "https://www.youtube.com/watch?v=abc",
      "http://www.youtube.com/watch?v=abc",
      "https://youtube.com.golpe.com/abc",
      "javascript:alert(1)//https://youtu.be/abc",
    ];
    const csv = `Data,Título,Vídeo\n${videos.map((url, n) => `,X${n},${url}`).join("\n")}`;
    expect(parseWorship(csv).songs.map(({ videoUrl }) => videoUrl)).toEqual([
      videos[0],
      undefined,
      undefined,
      undefined,
    ]);
  });

  it("avisa quando falta uma coluna", () => {
    expect(() => parseWorship("Data,Nome\n03/01/2027,y")).toThrow(
      "Faltam colunas",
    );
  });
});

describe("parseLyrics", () => {
  it("transforma o nome da parte em rótulo", () => {
    const text = "[REFRÃO]\nLinha um\nPonte:\nLinha dois\nRefrão de paz";
    expect(parseLyrics(text)).toEqual([
      { label: "Refrão", lines: ["Linha um"] },
      { label: "Ponte", lines: ["Linha dois", "Refrão de paz"] },
    ]);
  });

  it("repete o refrão onde só aparece o nome dele", () => {
    const text =
      "Refrão\n\nVem\n\nVerso 2\nOutra\n\n(Refrão 2x)\n\nFim da canção";
    expect(parseLyrics(text)).toEqual([
      { label: "Refrão", lines: ["Vem"] },
      { label: "Verso 2", lines: ["Outra"] },
      { label: "Refrão 2x", lines: ["Vem"] },
      { lines: ["Fim da canção"] },
    ]);
  });

  it("não inventa estrofe para letra vazia nem para rótulo sem letra", () => {
    expect(parseLyrics("")).toEqual([]);
    expect(parseLyrics("\n\nPonte\n\n")).toEqual([]);
  });
});

describe("upcomingSongs", () => {
  const sunday: WeeklyService = {
    id: "domingo",
    title: "Culto da Família",
    description: "",
    weekday: 0,
    time: "18:00",
    durationMinutes: 120,
    livestream: true,
  };
  const schedule = [
    { date: "2027-01-10", title: "Segunda", songId: "x" },
    { date: "2027-01-03", title: "Primeira", songId: "x" },
    { date: "2027-01-05", title: "Sem culto na agenda", songId: "x" },
  ];
  const at = (time: string, special: SpecialEvent[] = []) =>
    upcomingSongs({
      schedule,
      weekly: [sunday],
      special,
      now: new Date(`${time}-03:00`),
      timeZone,
    });

  it("mostra a do culto antes e durante, e passa adiante quando ele acaba", () => {
    expect(at("2027-01-03T08:00")[0].title).toBe("Primeira");
    expect(at("2027-01-03T19:59")[0].title).toBe("Primeira");
    expect(at("2027-01-03T20:00")[0].title).toBe("Sem culto na agenda");
  });

  it("traz o culto do dia, quando a agenda tem um", () => {
    const [first, second] = at("2027-01-03T08:00");
    expect(first.service?.title).toBe("Culto da Família");
    expect(second.service).toBeNull();
  });

  it("mantém até meia-noite a data que não tem culto na agenda", () => {
    expect(at("2027-01-05T23:59")[0].title).toBe("Sem culto na agenda");
    expect(at("2027-01-06T00:00")[0].title).toBe("Segunda");
  });

  it("continua na canção da vigília depois da meia-noite", () => {
    const vigil: SpecialEvent = {
      id: "vigilia",
      title: "Vigília",
      description: "",
      startsAt: "2027-01-05T22:00",
      durationMinutes: 240,
      livestream: false,
    };
    expect(at("2027-01-06T01:00", [vigil])[0].service?.title).toBe("Vigília");
    expect(at("2027-01-06T02:00", [vigil])[0].title).toBe("Segunda");
  });
});

describe("readWorship", () => {
  const sheet = { id: "abc", tab: "7" };
  const reply = (body: string, type: string, status = 200) =>
    new Response(body, { status, headers: { "content-type": type } });

  afterEach(() => vi.unstubAllGlobals());

  it("lê a aba pelo número dela", async () => {
    const google = vi.fn(async () =>
      reply("Data,Título\n03/01/2027,Ele é Fiel", "text/csv; charset=utf-8"),
    );
    vi.stubGlobal("fetch", google);
    const { songs, schedule } = await readWorship(sheet);
    expect(google).toHaveBeenCalledWith(
      expect.stringMatching(/\/abc\/.*gid=7$/),
      expect.anything(),
    );
    expect(schedule[0].songId).toBe(songs[0].id);
  });

  it("recusa a página de entrada de uma planilha fechada", async () => {
    vi.stubGlobal("fetch", async () => reply("<html>", "text/html"));
    await expect(readWorship(sheet)).rejects.toThrow("Não deu para ler");
  });

  it("recusa planilha que não existe", async () => {
    vi.stubGlobal("fetch", async () => reply("<html>", "text/html", 404));
    await expect(readWorship(sheet)).rejects.toThrow("404");
  });
});
