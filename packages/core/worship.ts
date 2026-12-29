import { dateKey, nextOccurrences, type AgendaInput } from "./agenda.ts";
import { sheetCsvUrl } from "./links.ts";
import { slugify } from "./slug.ts";
import type {
  Occurrence,
  ScheduledSong,
  Song,
  Stanza,
  Worship,
  WorshipSheet,
} from "./types.ts";

const DAY = 24 * 60 * 60_000;

/** Lê as duas abas da planilha. Dá erro quando ela está fechada ou fora do ar. */
export async function readWorship(
  sheet: WorshipSheet,
  signal?: AbortSignal,
): Promise<Worship> {
  const readTab = async (tab: string) => {
    const response = await fetch(sheetCsvUrl(sheet.id, tab), { signal });
    // Planilha fechada não dá erro: vem a página de entrada do Google.
    const type = response.headers.get("content-type") ?? "";
    if (!response.ok || !type.startsWith("text/csv")) {
      throw new Error(
        `Não deu para ler a aba ${tab} da planilha de louvor (${response.status}). Ela está aberta para quem tem o link?`,
      );
    }
    return response.text();
  };

  const [songsCsv, scheduleCsv] = await Promise.all([
    readTab(sheet.songsTab),
    readTab(sheet.scheduleTab),
  ]);
  const songs = parseSongs(songsCsv);
  return { songs, schedule: parseSchedule(scheduleCsv, songs) };
}

/** Aba "Canções": Título, Autor, Letra e Vídeo. */
export function parseSongs(csv: string): Song[] {
  const songs: {
    title: string;
    author: string;
    lyrics: string;
    video: string;
  }[] = [];
  for (const row of readTable(csv, ["titulo", "letra"], ["autor", "video"])) {
    if (row.titulo) {
      songs.push({
        title: row.titulo,
        author: row.autor,
        lyrics: row.letra,
        video: row.video,
      });
    } else if (songs.length > 0) {
      // Letra colada fora do modo de edição se espalha, uma linha por célula. Sem
      // título, a linha continua a canção de cima.
      songs[songs.length - 1].lyrics += `\n${row.letra}`;
    }
  }

  const taken = new Set<string>();
  return songs.map(({ title, author, lyrics, video }) => ({
    id: uniqueId(title, taken),
    title,
    author: author || undefined,
    stanzas: parseLyrics(lyrics),
    videoUrl: YOUTUBE.test(video) ? video : undefined,
  }));
}

/** Aba "Cultos": Data e Canção. Linha sem data válida ou sem canção é ignorada. */
export function parseSchedule(csv: string, songs: Song[]): ScheduledSong[] {
  return readTable(csv, ["data", "cancao"]).flatMap((row) => {
    const date = parseDate(row.data);
    if (!date || !row.cancao) return [];
    const song = songs.find(
      ({ title }) => slugify(title) === slugify(row.cancao),
    );
    return [{ date, title: song?.title ?? row.cancao, songId: song?.id }];
  });
}

/** Separa as estrofes nas linhas em branco e nos rótulos, como "Refrão". */
export function parseLyrics(text: string): Stanza[] {
  const stanzas: Stanza[] = [];
  const written = (label: string) =>
    stanzas.find(
      (stanza) =>
        stanza.label !== undefined &&
        labelKey(stanza.label) === labelKey(label) &&
        stanza.lines.length > 0,
    );
  let open = false;

  for (const line of text.split(/\r?\n/).map((line) => line.trim())) {
    if (LABEL.test(slugify(line))) {
      const label = line
        .replace(/[[\]():]/g, "")
        .trim()
        .toLowerCase();
      stanzas.push({
        label: label.charAt(0).toUpperCase() + label.slice(1),
        lines: [],
      });
      open = true;
    } else if (line) {
      if (!open) stanzas.push({ lines: [] });
      stanzas[stanzas.length - 1].lines.push(line);
      open = true;
    } else {
      // A linha em branco logo depois de um rótulo novo é só espaço.
      const last = stanzas.at(-1);
      open = Boolean(last?.label && !last.lines.length && !written(last.label));
    }
  }

  // "Refrão" sozinho pede para repetir. A letra vem de novo, e ninguém precisa
  // voltar a tela enquanto canta.
  return stanzas
    .map((stanza) =>
      stanza.label && stanza.lines.length === 0
        ? { ...stanza, lines: written(stanza.label)?.lines ?? [] }
        : stanza,
    )
    .filter((stanza) => stanza.lines.length > 0);
}

export type UpcomingSong = ScheduledSong & {
  /** Culto daquele dia. Fica vazio quando a agenda não tem um. */
  service: Occurrence | null;
};

/** Canções dos próximos cultos, começando pelo que está acontecendo agora. */
export function upcomingSongs({
  schedule,
  ...agenda
}: AgendaInput & { schedule: ScheduledSong[] }): UpcomingSong[] {
  const { now, timeZone } = agenda;
  const today = dateKey(now, timeZone);
  // Desde ontem, para saber também quais cultos já terminaram.
  const services = nextOccurrences(
    { ...agenda, now: new Date(now.getTime() - DAY) },
    Infinity,
  );
  return schedule
    .map((song) => ({
      ...song,
      service:
        services.find(
          ({ startsAt }) => dateKey(startsAt, timeZone) === song.date,
        ) ?? null,
    }))
    .filter(({ date, service }) =>
      service ? service.endsAt > now : date >= today,
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** "[REFRÃO]:" e "Refrão (2x)" são rótulos. "Refrão de paz" já é letra. */
const LABEL =
  /^(?:pre-)?(?:refrao|coro|ponte|estrofe|verso|parte|final)(?:-\d+)?(?:-\d+x)?$/;

const labelKey = (label: string) => slugify(label).replace(/-\d+x$/, "");

const YOUTUBE =
  /^https:\/\/(?:www\.|m\.|music\.)?(?:youtube\.com|youtu\.be)\/\S+$/;

function uniqueId(title: string, taken: Set<string>): string {
  const slug = slugify(title) || "cancao";
  let id = slug;
  for (let copy = 2; taken.has(id); copy++) id = `${slug}-${copy}`;
  taken.add(id);
  return id;
}

/** "3/1/2027" vira "2027-01-03". Data que não existe vira null. */
function parseDate(text: string): string | null {
  const [, day, month, year] = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(text) ?? [];
  if (!year) return null;
  const key = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  const time = Date.parse(key);
  if (Number.isNaN(time)) return null;
  return new Date(time).toISOString().startsWith(key) ? key : null;
}

/**
 * Linhas de uma aba, com as colunas achadas pelo começo do nome: "Vídeo (link)"
 * também é "video". Elas podem mudar de ordem, e pode haver um título em cima.
 */
function readTable<Required extends string, Optional extends string = never>(
  csv: string,
  required: Required[],
  optional: Optional[] = [],
): Record<Required | Optional, string>[] {
  const rows = parseCsv(csv);
  const find = (row: string[], name: string) =>
    row.findIndex((cell) => slugify(cell).startsWith(name));
  const header = rows.findIndex((row) =>
    required.every((name) => find(row, name) >= 0),
  );
  if (header < 0) {
    throw new Error(
      `Faltam colunas na planilha de louvor: ${required.join(", ")}.`,
    );
  }
  const columns = [...required, ...optional].map(
    (name) => [name, find(rows[header], name)] as const,
  );
  return rows
    .slice(header + 1)
    .map(
      (row) =>
        Object.fromEntries(
          columns.map(([name, index]) => [name, row[index]?.trim() ?? ""]),
        ) as Record<Required | Optional, string>,
    );
}

/** Texto com vírgula ou quebra de linha vem entre aspas, e cada aspa dele, em dobro. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if (quoted) {
      if (char !== '"') cell += char;
      else if (text[index + 1] === '"') cell += text[++index];
      else quoted = false;
    } else if (char === '"') {
      quoted = true;
    } else if (char === "," || char === "\n") {
      row.push(cell);
      cell = "";
      if (char === "\n") {
        rows.push(row);
        row = [];
      }
    } else if (char !== "\r") {
      cell += char;
    }
  }
  return [...rows, [...row, cell]];
}
