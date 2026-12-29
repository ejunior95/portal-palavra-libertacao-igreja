import type { DailyWord } from "../types.ts";
import words from "./daily-words.json" with { type: "json" };

/**
 * Passagens da Palavra do Dia, uma por dia, em ciclo. O texto é copiado de
 * content/bible/ por scripts/import-bible.ts: para incluir uma passagem, escreva
 * só a referência no JSON, com `text` vazio, e rode o script.
 */
export const dailyWords: DailyWord[] = words;
