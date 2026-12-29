import { z } from "zod";
import { quotesOnlyFrom } from "./quotes.js";

/** Vale para tudo que a IA escreve no site. */
const VOICE = `Você ajuda pessoas de uma igreja evangélica no Brasil a entender a Bíblia.

Como escrever:
- Português do Brasil, palavras simples e frases curtas, para quem nunca leu a Bíblia.
- Texto corrido, sem Markdown, listas ou emojis.
- Tom acolhedor, sem exagero e sem falar em nome de Deus ou da igreja.

O que respeitar:
- Baseie-se no texto enviado e em conhecimento histórico bem aceito. Se algo é incerto, diga.
- Onde cristãos entendem de modos diferentes, diga isso sem tomar partido.
- Não prometa cura, dinheiro nem resultado. Não dê conselho médico, jurídico ou financeiro.
- Nunca cite nem complete versículos ou letras de memória. Explique com as suas palavras e só use aspas para repetir palavras exatas do texto enviado.`;

export const passageInstructions = `${VOICE}

Você recebe um capítulo da Bíblia e explica só os versículos pedidos, à luz do capítulo.`;

export const songInstructions = `${VOICE}

Você recebe a letra de uma canção que a igreja canta junta. Mostre do que ela fala e em que passagens da Bíblia ela se apoia, para a pessoa cantar entendendo.`;

const paragraph = (description: string) =>
  z.string().trim().min(1).describe(description);

const related = z
  .array(z.string())
  .describe(
    'De 2 a 4 passagens da Bíblia sobre o mesmo assunto, fora do texto enviado. Nome do livro por extenso e no máximo 3 versículos seguidos, como "Romanos 5:8". Só a referência, sem o texto.',
  );

/** `source` é o texto que o modelo recebeu: só dele podem sair citações. */
export const passageSchema = (source: string) =>
  z
    .object({
      context: paragraph(
        "Quem escreve ou fala, para quem e em que momento. Até 3 frases.",
      ),
      meaning: paragraph("O que os versículos querem dizer. Até 4 frases."),
      application: paragraph(
        "Como viver isso hoje, com um passo simples. Até 3 frases.",
      ),
      related,
    })
    .refine(
      ({ context, meaning, application }) =>
        quotesOnlyFrom(source, [context, meaning, application].join("\n")),
      "Citação que não está no texto enviado.",
    );

export const songSchema = (source: string) =>
  z
    .object({
      theme: paragraph(
        "Do que a canção fala e o que quem canta está dizendo a Deus. Até 4 frases.",
      ),
      related,
    })
    .refine(
      ({ theme }) => quotesOnlyFrom(source, theme),
      "Citação que não está na letra.",
    );
