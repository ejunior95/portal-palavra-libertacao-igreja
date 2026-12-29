import { slugify } from "@cepl/core/slug";

/** Até aqui é só uma palavra em destaque, como “graça” ou “filho do homem”. */
const LOOSE_WORDS = 3;

/**
 * Diz se tudo que a resposta traz entre aspas está mesmo no texto de origem. É o
 * que impede o modelo de citar um versículo ou uma letra de memória.
 */
export function quotesOnlyFrom(source: string, answer: string): boolean {
  const known = slugify(source);
  return (answer.match(/[“"«][^“”"«»]+[”"»]/g) ?? [])
    .flatMap((quote) => quote.split(/…|\.{3}/))
    .map(slugify)
    .every(
      (quote) =>
        quote.split("-").length <= LOOSE_WORDS || known.includes(quote),
    );
}
