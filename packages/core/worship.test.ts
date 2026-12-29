import { afterEach, describe, expect, it, vi } from "vitest";
import { church } from "./content/church.ts";
import type { SpecialEvent, WeeklyService } from "./types.ts";
import {
  parseLyrics,
  parseSchedule,
  parseSongs,
  readWorship,
  upcomingSongs,
} from "./worship.ts";

const { timeZone } = church;

describe("parseSongs", () => {
  it("lê letra com vírgula, aspas e quebra de linha", () => {
    const csv = [
      "Título,Autor,Letra,Vídeo",
      '"Rei, meu Rei",Fulano,"Linha um, com vírgula',
      'Ele diz ""vem""',
      "",
      'Outra estrofe",https://youtu.be/abc123',
    ].join("\r\n");
    expect(parseSongs(csv)).toEqual([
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

  it("junta a letra espalhada em várias linhas da planilha", () => {
    const csv = `Título,Autor,Letra
Primeira,,Linha um
,,Linha dois
,,
,,Linha três
Segunda,,Outra letra
,,`;
    const [first, second] = parseSongs(csv);
    expect(first.stanzas).toEqual([
      { lines: ["Linha um", "Linha dois"] },
      { lines: ["Linha três"] },
    ]);
    expect(second.stanzas).toEqual([{ lines: ["Outra letra"] }]);
  });

  it("acha as colunas em qualquer ordem, com um título em cima", () => {
    const csv = `Repertório 2027,,,
VIDEO (link do YouTube),LETRA,Autores,titulo
,Linha,Fulano e Sicrano,Canção`;
    expect(parseSongs(csv)).toEqual([
      expect.objectContaining({
        title: "Canção",
        author: "Fulano e Sicrano",
        stanzas: [{ lines: ["Linha"] }],
      }),
    ]);
  });

  it("dá endereços diferentes a títulos repetidos", () => {
    const csv = `Título,Letra\nSanto,a\nSanto 2,b\nSanto,c\n!!!,d`;
    expect(parseSongs(csv).map(({ id }) => id)).toEqual([
      "santo",
      "santo-2",
      "santo-3",
      "cancao",
    ]);
  });

  it("só aceita vídeo do YouTube", () => {
    const videos = [
      "https://www.youtube.com/watch?v=abc",
      "http://www.youtube.com/watch?v=abc",
      "https://youtube.com.golpe.com/abc",
      "javascript:alert(1)//https://youtu.be/abc",
    ];
    const csv = `Título,Letra,Vídeo\n${videos.map((url) => `X,y,${url}`).join("\n")}`;
    expect(parseSongs(csv).map(({ videoUrl }) => videoUrl)).toEqual([
      videos[0],
      undefined,
      undefined,
      undefined,
    ]);
  });

  it("avisa quando falta uma coluna", () => {
    expect(() => parseSongs("Nome,Letra\nX,y")).toThrow("Faltam colunas");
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

describe("parseSchedule", () => {
  const songs = parseSongs("Título,Letra\nEle é Fiel,a");

  it("liga a data à canção, sem ligar para acento e maiúscula", () => {
    const csv = "Data,Canção\n3/1/2027,ele e fiel\n06/01/2027,Ainda sem letra";
    expect(parseSchedule(csv, songs)).toEqual([
      { date: "2027-01-03", title: "Ele é Fiel", songId: "ele-e-fiel" },
      { date: "2027-01-06", title: "Ainda sem letra", songId: undefined },
    ]);
  });

  it("ignora data que não existe e linha incompleta", () => {
    const csv = "Data,Canção\n31/02/2027,X\n03/01,X\n10/13/2027,X\n10/01/2027,";
    expect(parseSchedule(csv, songs)).toEqual([]);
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
    { date: "2027-01-10", title: "Segunda" },
    { date: "2027-01-03", title: "Primeira" },
    { date: "2027-01-05", title: "Sem culto na agenda" },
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
  const sheet = { id: "abc", songsTab: "0", scheduleTab: "7" };
  const reply = (body: string, type: string, status = 200) =>
    new Response(body, { status, headers: { "content-type": type } });

  afterEach(() => vi.unstubAllGlobals());

  it("lê cada aba pelo número dela", async () => {
    vi.stubGlobal("fetch", async (url: string) =>
      reply(
        url.endsWith("gid=0")
          ? "Título,Letra\nEle é Fiel,Linha"
          : "Data,Canção\n03/01/2027,Ele é Fiel",
        "text/csv; charset=utf-8",
      ),
    );
    const { songs, schedule } = await readWorship(sheet);
    expect(songs).toHaveLength(1);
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
