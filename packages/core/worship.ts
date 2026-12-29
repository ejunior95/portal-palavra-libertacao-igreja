import { dateKey, nextOccurrences, type AgendaInput } from "./agenda.ts";
import { sheetCsvUrl } from "./links.ts";
import { slugify } from "./slug.ts";
import type {
  Occurrence,
  ScheduledSong,
  Stanza,
  Worship,
  WorshipSheet,
} from "./types.ts";

const DAY = 24 * 60 * 60_000;

/** Lê a planilha. Dá erro quando ela está fechada ou fora do ar. */
export async function readWorship(
  { id, tab }: WorshipSheet,
  signal?: AbortSignal,
): Promise<Worship> {
  const response = await fetch(sheetCsvUrl(id, tab), { signal });
  // Planilha fechada não dá erro: vem a página de entrada do Google.
  const type = response.headers.get("content-type") ?? "";
  if (!response.ok || !type.startsWith("text/csv")) {
    throw new Error(
      `Não deu para ler a planilha de louvor (${response.status}). Ela está aberta para quem tem o link?`,
    );
  }
  return parseWorship(await response.text());
}

/**
 * Colunas Data, Título, Autor, Letra e Vídeo, com uma linha por culto. Sem data
 * válida, a canção entra só no repertório.
 */
export function parseWorship(csv: string): Worship {
  const rows: SheetRow[] = [];
  let above: SheetRow | undefined;
  for (const row of readTable(
    csv,
    ["data", "titulo"],
    ["autor", "letra", "video"],
  )) {
    if (row.titulo) {
      above = row;
      rows.push(row);
    } else if (row.data) {
      // Culto ainda sem canção.
      above = undefined;
    } else if (above) {
      // Letra colada fora do modo de edição se espalha, uma linha por célula. Sem
      // data nem título, a linha continua a canção de cima.
      above.letra += `\n${row.letra}`;
    }
  }

  const songs: SheetRow[] = [];
  const dates: { date: string; song: SheetRow }[] = [];
  for (const row of rows) {
    // A mesma canção volta em outros cultos, e basta preencher tudo uma vez.
    let song = songs.find((known) => isSameSong(known, row));
    if (song) {
      song.autor ||= row.autor;
      song.video ||= row.video;
      if (!song.letra.trim()) song.letra = row.letra;
    } else {
      song = row;
      songs.push(song);
    }
    const date = parseDate(row.data);
    if (date) dates.push({ date, song });
  }

  const taken = new Set<string>();
  const ids = new Map(
    songs.map((song) => [song, uniqueId(song.titulo, taken)]),
  );
  return {
    songs: songs.map((song) => ({
      id: ids.get(song)!,
      title: song.titulo,
      author: song.autor || undefined,
      stanzas: parseLyrics(song.letra),
      videoUrl: YOUTUBE.test(song.video) ? song.video : undefined,
    })),
    schedule: dates.map(({ date, song }) => ({
      date,
      title: song.titulo,
      songId: ids.get(song)!,
    })),
  };
}

type SheetRow = Record<"data" | "titulo" | "autor" | "letra" | "video", string>;

/** Títulos iguais de autores diferentes são canções diferentes. */
const isSameSong = (a: SheetRow, b: SheetRow) =>
  slugify(a.titulo) === slugify(b.titulo) &&
  (!a.autor || !b.autor || slugify(a.autor) === slugify(b.autor));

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
