import { describe, expect, it } from "vitest";
import { loadChapter, passageText } from "./bible-text.ts";
import {
  chapterPath,
  findBook,
  findPassage,
  formatReference,
  joinVerses,
  neighborChapters,
  parseReference,
  passagePath,
} from "./bible.ts";
import { books } from "./content/bible/books.ts";
import { dailyWords } from "./content/daily-words.ts";

const reference = (text: string) => {
  const passage = parseReference(text);
  return passage && formatReference(passage);
};

describe("texto da Bíblia", () => {
  it("está completo", async () => {
    const empty: string[] = [];
    let chapters = 0;
    let verses = 0;
    for (const book of books) {
      for (const [index, count] of book.verses.entries()) {
        const chapter = index + 1;
        const text = await loadChapter({ book, chapter });
        expect(text.verses).toHaveLength(count);
        chapters += 1;
        verses += count;
        text.verses.forEach((verse, position) => {
          if (!verse) empty.push(`${book.name} ${chapter}:${position + 1}`);
        });
      }
    }
    expect([books.length, chapters, verses]).toEqual([66, 1_189, 31_102]);
    // A edição só traz uma nota no lugar deste.
    expect(empty).toEqual(["Atos 28:29"]);
  });

  it("é o mesmo da Palavra do Dia", async () => {
    for (const word of dailyWords) {
      const passage = parseReference(word.reference);
      expect(passage, word.reference).not.toBeNull();
      expect(formatReference(passage!)).toBe(word.reference);
      expect(await passageText(passage!)).toBe(word.text);
    }
  });
});

describe("referências", () => {
  it("entende as formas mais comuns", () => {
    expect(reference("João 3:16")).toBe("João 3:16");
    expect(reference("Filipenses 4:6–7")).toBe("Filipenses 4:6-7");
    expect(reference("1 Co 13.4")).toBe("1 Coríntios 13:4");
    expect(reference("I João 4:9")).toBeNull();
    expect(reference("Salmo 23:1 - 3")).toBe("Salmos 23:1-3");
    expect(reference("Cântico dos Cânticos 8:7")).toBe("Cantares 8:7");
  });

  it("não confunde Jó com João", () => {
    expect(reference("Jó 19:25")).toBe("Jó 19:25");
    expect(reference("Jo 3:16")).toBe("João 3:16");
    expect(findBook("jo")?.name).toBe("Jó");
  });

  it("recusa o que não existe", () => {
    expect(reference("João 3:99")).toBeNull();
    expect(reference("João 30:1")).toBeNull();
    expect(reference("João 3:18-16")).toBeNull();
    expect(reference("João 3:0")).toBeNull();
    expect(reference("Tomé 1:1")).toBeNull();
    expect(reference("João 3")).toBeNull();
    expect(reference("")).toBeNull();
    expect(findPassage(undefined, 1, "1")).toBeNull();
    expect(findPassage(findBook("joao"), 3, "16abc")).toBeNull();
  });

  it("monta os endereços", () => {
    expect(chapterPath({ book: findBook("1-corintios")!, chapter: 13 })).toBe(
      "/biblia/1-corintios/13",
    );
    expect(passagePath(parseReference("João 3:16")!)).toBe(
      "/biblia/joao/3#v16",
    );
    expect(passagePath(parseReference("Filipenses 4:6-7")!)).toBe(
      "/biblia/filipenses/4#v6-7",
    );
  });
});

describe("capítulo vizinho", () => {
  const around = (slug: string, chapter: number) => {
    const { previous, next } = neighborChapters({
      book: findBook(slug)!,
      chapter,
    });
    return [previous, next].map(
      (place) => place && `${place.book.name} ${place.chapter}`,
    );
  };

  it("passa de um livro para o outro e para nas pontas", () => {
    expect(around("joao", 3)).toEqual(["João 2", "João 4"]);
    expect(around("mateus", 1)).toEqual(["Malaquias 4", "Mateus 2"]);
    expect(around("genesis", 1)).toEqual([null, "Gênesis 2"]);
    expect(around("apocalipse", 22)).toEqual(["Apocalipse 21", null]);
  });
});

describe("citação fora do capítulo", () => {
  it("tira aspas sem par e fecha a frase cortada", () => {
    expect(joinVerses(["“Vinde a mim todos,", "e achareis descanso;"])).toBe(
      "Vinde a mim todos, e achareis descanso.",
    );
    expect(joinVerses(["Ele disse: “Eu sou a ‘luz’”."])).toBe(
      "Ele disse: “Eu sou a ‘luz’”.",
    );
    expect(joinVerses(["por ele”.", ""])).toBe("por ele.");
  });
});
