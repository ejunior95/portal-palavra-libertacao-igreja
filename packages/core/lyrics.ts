import { lyricsSearchUrl } from "./links.ts";
import { slugify } from "./slug.ts";
import type { Song, Stanza } from "./types.ts";
import { parseLyrics } from "./worship.ts";

type Recording = {
  trackName: string;
  artistName: string;
  plainLyrics: string | null;
};

/**
 * Busca no LRCLIB, uma base aberta, a letra de uma canção que veio sem ela na
 * planilha. Volta vazia quando nenhuma gravação tem o mesmo título e o mesmo
 * autor: é melhor ficar sem letra do que mostrar a de outra canção. Dá erro quando
 * a base está fora do ar.
 */
export async function findLyrics(
  { title, author }: Pick<Song, "title" | "author">,
  signal?: AbortSignal,
): Promise<Stanza[]> {
  if (!author) return [];
  const response = await fetch(lyricsSearchUrl(title, author), { signal });
  if (!response.ok) {
    throw new Error(`O LRCLIB não respondeu à busca (${response.status}).`);
  }
  const recordings = (await response.json()) as Recording[];
  return parseLyrics(
    mostCommon(
      recordings.flatMap(({ trackName, artistName, plainLyrics }) =>
        plainLyrics?.trim() &&
        titleKey(trackName) === titleKey(title) &&
        sameArtist(artistName, author)
          ? [plainLyrics.trim()]
          : [],
      ),
    ),
  );
}

/** "Canção (Ao Vivo)" é a mesma canção. "Canção (Español)" não é. */
const titleKey = (title: string) =>
  slugify(title).replace(/-(?:ao-vivo|live)(?:-\d{4})?$/, "");

/** A gravação pode ter convidados: "Fulana, Sicrano" serve para "Fulana". */
const sameArtist = (artist: string, author: string) =>
  [artist, ...artist.split(/[,;/&+]|\b(?:feat|ft|part)\b\.?/i)].some(
    (name) => slugify(name) === slugify(author),
  );

/**
 * Qualquer pessoa pode enviar letra para a base. A que mais se repete tem menos
 * chance de erro. Antes disso vem a separação em estrofes: num bloco só, quem canta
 * se perde.
 */
function mostCommon(texts: string[]): string {
  const separated = texts.filter((text) => /\n\s*\n/.test(text));
  const copies = new Map<string, string[]>();
  for (const text of separated.length > 0 ? separated : texts) {
    const key = slugify(text);
    copies.set(key, [...(copies.get(key) ?? []), text]);
  }
  const [best] = [...copies.values()].sort((a, b) => b.length - a.length);
  return best?.[0] ?? "";
}
