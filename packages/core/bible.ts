import { books } from "./content/bible/books.ts";
import { slugify } from "./slug.ts";
import type { Book } from "./types.ts";

/** Um ou mais versículos seguidos do mesmo capítulo. */
export type Passage = {
  book: Book;
  chapter: number;
  from: number;
  to: number;
};

export type ChapterRef = Pick<Passage, "book" | "chapter">;

/** Trecho maior que este não ganha explicação da IA. */
export const MAX_EXPLAINED_VERSES = 5;

/** Livro pelo nome que aparece no endereço: "1-corintios". */
export function findBook(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}

const compact = (name: string) => slugify(name).replaceAll("-", "");

/** Outros nomes em uso para o mesmo livro. */
const ALIASES: Record<string, string> = {
  salmo: "salmos",
  canticos: "cantares",
  canticodoscanticos: "cantares",
  atosdosapostolos: "atos",
};

function bookByName(name: string): Book | undefined {
  // Nas abreviações o acento importa: "Jó" e "Jo", de João, são livros diferentes.
  const short = name.replace(/\s/g, "").toLowerCase();
  const key = compact(name);
  return (
    books.find((book) => book.short.toLowerCase() === short) ??
    books.find((book) => compact(book.name) === (ALIASES[key] ?? key))
  );
}

/** Devolve a passagem só se ela existe. `verses` é "16" ou "6-7". */
export function findPassage(
  book: Book | undefined,
  chapter: number,
  verses: string,
): Passage | null {
  const [, first, last = first] =
    /^(\d{1,3})(?:-(\d{1,3}))?$/.exec(verses) ?? [];
  const from = Number(first);
  const to = Number(last);
  const count = book?.verses[chapter - 1];
  if (!book || !count || !(from >= 1 && from <= to && to <= count)) return null;
  return { book, chapter, from, to };
}

/** Lê "João 3:16", "Filipenses 4:6-7", "1 Co 13.4" e afins. */
export function parseReference(reference: string): Passage | null {
  const parts =
    /^\s*([1-3]?\s*[^\d:.,;]+?)\.?\s*(\d+)\s*[:.]\s*([\d\s–-]+)$/.exec(
      reference,
    );
  if (!parts) return null;
  const [, name, chapter, verses] = parts;
  return findPassage(
    bookByName(name),
    Number(chapter),
    verses.replace(/\s/g, "").replace("–", "-"),
  );
}

export function formatVerses({ from, to }: Pick<Passage, "from" | "to">) {
  return from === to ? `${from}` : `${from}-${to}`;
}

export function formatReference(passage: Passage): string {
  return `${passage.book.name} ${passage.chapter}:${formatVerses(passage)}`;
}

export function chapterPath({ book, chapter }: ChapterRef): string {
  return `/biblia/${book.slug}/${chapter}`;
}

/** Abre o capítulo já no versículo. */
export function passagePath(passage: Passage): string {
  return `${chapterPath(passage)}#v${formatVerses(passage)}`;
}

/** Capítulos antes e depois, passando de um livro para o outro. */
export function neighborChapters({ book, chapter }: ChapterRef): {
  previous: ChapterRef | null;
  next: ChapterRef | null;
} {
  const position = books.indexOf(book);
  const before = books[position - 1];
  const after = books[position + 1];
  return {
    previous:
      chapter > 1
        ? { book, chapter: chapter - 1 }
        : before
          ? { book: before, chapter: before.verses.length }
          : null,
    next:
      chapter < book.verses.length
        ? { book, chapter: chapter + 1 }
        : after
          ? { book: after, chapter: 1 }
          : null,
  };
}

/** Tira as aspas que abrem ou fecham fora do trecho. */
function dropLooseQuotes(text: string): string {
  const characters = [...text];
  const loose = new Set<number>();
  for (const [open, close] of ["“”", "‘’"]) {
    const waiting: number[] = [];
    characters.forEach((character, index) => {
      if (character === open) waiting.push(index);
      if (character === close && waiting.pop() === undefined) loose.add(index);
    });
    waiting.forEach((index) => loose.add(index));
  }
  return characters.filter((_, index) => !loose.has(index)).join("");
}

/** Junta versículos num texto corrido, para citar fora do capítulo. */
export function joinVerses(verses: string[]): string {
  return (
    dropLooseQuotes(verses.filter(Boolean).join(" "))
      // A frase continuaria no versículo seguinte.
      .replace(/[,;:]$/, ".")
  );
}
