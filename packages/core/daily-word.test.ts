import { describe, expect, it } from "vitest";
import { dailyWords } from "./content/daily-words.ts";
import { formatDateKey, previousWords, wordForDate } from "./daily-word.ts";

describe("Palavra do Dia", () => {
  it("muda todo dia e não repete dentro do ciclo", () => {
    const seen = new Set(
      dailyWords.map((_, day) => {
        const date = new Date(Date.UTC(2027, 0, 1 + day));
        return wordForDate(dailyWords, date.toISOString().slice(0, 10));
      }),
    );
    expect(seen.size).toBe(dailyWords.length);
  });

  it("funciona antes da data inicial do ciclo", () => {
    expect(wordForDate(dailyWords, "2026-12-27")).toBeDefined();
  });

  it("lista os dias anteriores na ordem certa", () => {
    const [yesterday, before] = previousWords(dailyWords, "2027-01-01", 2);
    expect(yesterday.date).toBe("2026-12-31");
    expect(before.date).toBe("2026-12-30");
    expect(yesterday.reference).toBe(
      wordForDate(dailyWords, "2026-12-31").reference,
    );
  });

  it("escreve a data por extenso", () => {
    expect(formatDateKey("2027-01-03")).toBe("3 de janeiro");
  });
});
