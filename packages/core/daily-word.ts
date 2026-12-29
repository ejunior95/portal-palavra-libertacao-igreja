import { daysBetween } from "./agenda.ts";
import type { DailyWord } from "./types.ts";

const FIRST_DAY = "2027-01-01";

/** Passagem de uma data "AAAA-MM-DD". A mesma data dá sempre a mesma passagem. */
export function wordForDate(words: DailyWord[], date: string): DailyWord {
  const position = daysBetween(FIRST_DAY, date) % words.length;
  return words[(position + words.length) % words.length];
}

export type DatedWord = DailyWord & { date: string };

/** Passagens dos dias anteriores, da mais recente para a mais antiga. */
export function previousWords(
  words: DailyWord[],
  date: string,
  count: number,
): DatedWord[] {
  const total = Math.min(count, words.length - 1);
  return Array.from({ length: total }, (_, index) => {
    const day = new Date(Date.parse(date) - (index + 1) * 24 * 60 * 60_000)
      .toISOString()
      .slice(0, 10);
    return { ...wordForDate(words, day), date: day };
  });
}

/** "2027-01-03" vira "3 de janeiro". */
export function formatDateKey(date: string, withWeekday = false): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    ...(withWeekday && { weekday: "long" }),
  }).format(new Date(date));
}

/** Texto para compartilhar em WhatsApp, Instagram e afins. */
export function shareText(word: DailyWord): string {
  return `“${word.text}”\n${word.reference}`;
}
