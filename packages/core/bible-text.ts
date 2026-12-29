import { joinVerses, type ChapterRef, type Passage } from "./bible.ts";
import { bookTexts } from "./content/bible/texts.ts";
import type { ChapterText } from "./types.ts";

// Separado de bible.ts para a tela de escolha não levar os livros junto.

export async function loadChapter({
  book,
  chapter,
}: ChapterRef): Promise<ChapterText> {
  const { default: text } = await bookTexts[book.slug]();
  return text.chapters[chapter - 1];
}

export async function passageText(passage: Passage): Promise<string> {
  const { verses } = await loadChapter(passage);
  return joinVerses(verses.slice(passage.from - 1, passage.to));
}
