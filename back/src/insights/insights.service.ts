import {
  formatReference,
  MAX_EXPLAINED_VERSES,
  parseReference,
  passagePath,
  type Passage,
} from "@cepl/core/bible";
import { loadChapter, passageText } from "@cepl/core/bible-text";
import type { Insight, RelatedPassage, Song } from "@cepl/core/types";
import { AiOutputError, AiService } from "@nestjs/ai";
import { Injectable, NotFoundException } from "@nestjs/common";
import { OutboundRateLimitPolicy } from "@nestjs/resilience";
import type { z } from "zod";
import {
  passageInstructions,
  passageSchema,
  songInstructions,
  songSchema,
} from "./prompts.js";

/** Protege os créditos: perto de US$ 0,40 por dia, no pior caso. */
const DAILY_LIMIT = 300;
/** O site desiste de esperar depois de 30 segundos. */
const DEADLINE = 25_000;
const REMEMBERED = 1_000;
const MAX_RELATED = 4;

type Question<T> = {
  /** Identifica o pedido no log de uso. */
  label: string;
  instructions: string;
  prompt: string;
  schema: z.ZodType<T>;
};

@Injectable()
export class InsightsService {
  private readonly daily = new OutboundRateLimitPolicy({
    name: "explicações por dia",
    limit: DAILY_LIMIT,
    interval: "1d",
  });
  private readonly written = new Map<string, Promise<Insight>>();

  constructor(private readonly ai: AiService) {}

  passage(passage: Passage): Promise<Insight> {
    const reference = formatReference(passage);
    return this.once(reference, async () => {
      const { verses } = await loadChapter(passage);
      if (!verses.slice(passage.from - 1, passage.to).some(Boolean)) {
        throw new NotFoundException("Este versículo não tem texto.");
      }
      const chapter = verses
        .map((verse, index) => `${index + 1}. ${verse}`)
        .join("\n");
      const answer = await this.ask({
        label: "passagem",
        instructions: passageInstructions,
        // O capítulo vem antes da pergunta: assim o DeepSeek reaproveita esse
        // começo e cobra menos pelos outros versículos.
        prompt: `${passage.book.name}, capítulo ${passage.chapter}:\n${chapter}\n\nExplique ${reference}.`,
        schema: passageSchema(verses.join(" ")),
      });
      return {
        sections: [
          { title: "Contexto", text: answer.context },
          { title: "O que quer dizer", text: answer.meaning },
          { title: "Para viver hoje", text: answer.application },
        ],
        related: await relatedPassages(answer.related, reference),
      };
    });
  }

  song({ title, author, stanzas }: Song): Promise<Insight> {
    const lyrics = stanzas.map(({ lines }) => lines.join("\n")).join("\n\n");
    const text = `${title}\n\n${lyrics}`;
    // A letra é a chave: corrigida na planilha, ela ganha uma explicação nova.
    return this.once(text, async () => {
      const answer = await this.ask({
        label: "canção",
        instructions: songInstructions,
        prompt: `Canção${author ? ` de ${author}` : ""}: ${text}`,
        schema: songSchema(text),
      });
      return {
        sections: [{ title: "O que a canção diz", text: answer.theme }],
        related: await relatedPassages(answer.related),
      };
    });
  }

  /** Cada explicação é escrita uma vez, mesmo com vários pedidos ao mesmo tempo. */
  private once(key: string, write: () => Promise<Insight>): Promise<Insight> {
    const known = this.written.get(key);
    if (known) return known;

    const insight = write();
    this.written.set(key, insight);
    insight.catch(() => this.written.delete(key));

    const [oldest] = this.written.keys();
    if (this.written.size > REMEMBERED) this.written.delete(oldest);
    return insight;
  }

  private async ask<T>({ prompt, ...question }: Question<T>): Promise<T> {
    const abortSignal = AbortSignal.timeout(DEADLINE);
    const answer = (text: string) =>
      this.daily.execute(async () => {
        const { object } = await this.ai.generateObject({
          ...question,
          prompt: text,
          abortSignal,
        });
        return object;
      });

    try {
      return await answer(prompt);
    } catch (error) {
      if (!(error instanceof AiOutputError)) throw error;
      // Veio fora do formato ou com citação de memória: pede mais uma vez.
      return answer(`${prompt}\n\nResponda sem usar aspas.`);
    }
  }
}

/**
 * Do modelo aproveitamos só as referências. Cada uma é conferida, e o texto sai da
 * nossa Bíblia.
 */
async function relatedPassages(
  references: string[],
  except?: string,
): Promise<RelatedPassage[]> {
  const passages = new Map<string, Passage>();
  for (const reference of references) {
    const passage = parseReference(reference);
    if (!passage || passage.to - passage.from >= MAX_EXPLAINED_VERSES) continue;
    passages.set(formatReference(passage), passage);
  }
  if (except) passages.delete(except);

  return Promise.all(
    [...passages].slice(0, MAX_RELATED).map(async ([reference, passage]) => ({
      reference,
      path: passagePath(passage),
      text: await passageText(passage),
    })),
  );
}
