import type { DailyWord } from "../types";
import words from "./daily-words.json";

/**
 * Passagens da Palavra do Dia, uma por dia, em ciclo. Na fase do backend, o
 * agente de IA passa a escolher a referência; o texto continua vindo de uma
 * Bíblia, nunca gerado pelo modelo.
 */
export const dailyWords: DailyWord[] = words;

/** A licença CC BY 4.0 exige o crédito e o aviso de que houve ajuste. */
export const bibleCredit = {
  name: "Bíblia Livre",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.pt-br",
  authors: "Diego Santos, Mario Sérgio e Marco Teles, 2018",
  changes: "Colchetes editoriais e títulos dos salmos omitidos.",
} as const;
