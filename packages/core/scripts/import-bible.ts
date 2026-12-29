/**
 * Baixa a Bíblia Livre e gera content/bible/, com um arquivo por livro. Também
 * atualiza o texto da Palavra do Dia, para as duas nunca divergirem.
 *
 *   node packages/core/scripts/import-bible.ts
 *
 * Só precisa rodar de novo se a tradução ganhar uma edição nova. Os livros saem em
 * TypeScript, e não em JSON, porque o app não consegue carregar JSON sob demanda.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { inflateRawSync } from "node:zlib";
import { slugify } from "../slug.ts";
import type { BibleNote, Book, ChapterText } from "../types.ts";

const SOURCE = "https://ebible.org/Scriptures/porbr2018_usfm.zip";
const OUTPUT = new URL("../content/bible/", import.meta.url);
const DAILY_WORDS = new URL("../content/daily-words.json", import.meta.url);

/** Totais conhecidos: se não baterem, algo se perdeu na leitura. */
const EXPECTED = { books: 66, chapters: 1_189, verses: 31_102 };

/** Na ordem dos livros. As da edição são irregulares ("Joao", "1Joao"). */
const SHORT_NAMES =
  "Gn Êx Lv Nm Dt Js Jz Rt 1Sm 2Sm 1Rs 2Rs 1Cr 2Cr Ed Ne Et Jó Sl Pv Ec Ct Is Jr Lm Ez Dn Os Jl Am Ob Jn Mq Na Hc Sf Ag Zc Ml Mt Mc Lc Jo At Rm 1Co 2Co Gl Ef Fp Cl 1Ts 2Ts 1Tm 2Tm Tt Fm Hb Tg 1Pe 2Pe 1Jo 2Jo 3Jo Jd Ap".split(
    " ",
  );
const OLD_TESTAMENT_BOOKS = 39;

/** Defeitos desta edição, corrigidos sem escrever nenhuma palavra nova. */
const FIXES = [
  {
    // O versículo 19 veio colado no 18. A revisão anterior da mesma tradução
    // separa os dois neste ponto.
    book: "MRK",
    find: "estivesse com ele. Porém Jesus não lhe permitiu",
    replace: "estivesse com ele.\n\\v 19 Porém Jesus não lhe permitiu",
  },
  {
    // Fim de uma nota que vazou para o versículo, como mostra o arquivo oficial
    // da tradução (github.com/blivre/BibliaLivre).
    book: "MAT",
    find: "vos perseguem, perseguem”. Comparar com Lucas 6:27,28",
    replace: "vos perseguem,",
  },
];

/** Lê o zip sem depender de um programa instalado. */
function* unzip(zip: Buffer) {
  const end = zip.lastIndexOf("PK\x05\x06");
  let entry = zip.readUInt32LE(end + 16);
  while (zip.readUInt32LE(entry) === 0x02014b50) {
    const compressed = zip.readUInt16LE(entry + 10) === 8;
    const size = zip.readUInt32LE(entry + 20);
    const nameLength = zip.readUInt16LE(entry + 28);
    const local = zip.readUInt32LE(entry + 42);
    const name = zip.toString("utf8", entry + 46, entry + 46 + nameLength);
    const start =
      local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const data = zip.subarray(start, start + size);
    yield {
      name,
      text: (compressed ? inflateRawSync(data) : data).toString("utf8"),
    };
    entry +=
      46 +
      nameLength +
      zip.readUInt16LE(entry + 30) +
      zip.readUInt16LE(entry + 32);
  }
}

/** Tira as marcas de edição e as sobras delas. Nenhuma palavra muda. */
function tidy(text: string): string {
  return (
    text
      .replace(/\\add\*?/g, "")
      .replace(/[[\]{}]/g, "")
      .replaceAll("´", "'")
      // Faltou espaço onde a fonte emendou duas linhas.
      .replace(/([.,;:!?])(?=[A-Za-zÀ-ÿ“‘])/g, "$1 ")
      .replace(/\s+/g, " ")
      .replace(/ ([,.;:!?)”’])/g, "$1")
      .replace(/([(“‘]) /g, "$1")
      // Pontuação repetida em volta de uma nota.
      .replace(/[,:]([,.;])/g, "$1")
      .trim()
  );
}

const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

/** Escreve por extenso as siglas das notas. */
function spellOut(text: string): string {
  return tidy(
    text
      .replace(/\bLit\b\.?:?/g, "Literalmente:")
      .replace(/\blit\.:?/g, "literalmente:")
      .replace(/\bTrad\. alt(\.|ernativa)?:?/gi, "outra tradução:")
      .replace(/\s[–-]\s+(?=outra tradução)/g, ". ")
      .replace(/\bi\. ?e\b[.,]*/gi, "isto é,")
      .replace(/\bequiv\./g, "equivale a")
      .replace(/\bobscuro\b/gi, "sentido obscuro")
      .replace(/sentido obscuro\s*[.:–-]\s*/g, "sentido obscuro. ")
      // Começo de frase, já que as siglas viraram palavras minúsculas.
      .replace(
        /([.?!] )(outra tradução|literalmente)/g,
        (_, end, words) => `${end}${capitalize(words)}`,
      )
      .replace(/\b(também) v\./gi, "$1 no v.")
      .replace(/\bvv\./g, "versículos")
      .replace(/\bv\.\s*/g, "versículo "),
  );
}

/** As notas que comparam manuscritos gregos ficam de fora: são técnicas demais. */
const isAboutManuscripts = (note: string) => /\b([Nn]4|TR|RP)\b/.test(note);

function readNote(verse: number, source: string): BibleNote | null {
  if (isAboutManuscripts(source)) return null;
  const parts = /^\\fr \S+ (?:\\fk (.*?))?\\ft (.*)$/.exec(source.trim());
  if (!parts) throw new Error(`Nota fora do padrão: ${source}`);

  let [, word = "", text] = parts;
  // Às vezes a palavra vem separada só por "=".
  const equal = /^([^=]{1,60}?)\s*=\s*(.*)$/.exec(word || text);
  if (equal) {
    text = word ? `${equal[2]}. ${capitalize(text)}` : equal[2];
    word = equal[1];
  }
  text = capitalize(spellOut(text.replace(/^[\s.=]+/, "")));
  word = spellOut(word);
  return { verse, ...(word && { word }), text };
}

/** Passagens do Antigo Testamento citadas no versículo. */
function readQuotation(verse: number, source: string): BibleNote | null {
  const references = source
    .replace(/^\s*Ref\.\s*/, "")
    .split(/;\s*|,\s+(?=\d? ?[A-ZÀ-Ú])/)
    .map((reference) => reference.trim())
    .filter((reference) =>
      /^((\d )?[A-ZÀ-Ú]\S+ )?\d+:[\d,-]+$/.test(reference),
    );
  if (!/[A-ZÀ-Ú]/.test(references[0] ?? "")) return null;
  return { verse, text: `Citação de ${references.join("; ")}` };
}

function readBook(source: string) {
  const chapters: ChapterText[] = [];
  for (const line of source.split("\n")) {
    const [, marker, rest = ""] = /^\\(\w+)\s*(.*?)\s*$/.exec(line) ?? [];
    const chapter = chapters.at(-1);

    if (marker === "c") {
      chapters.push({ verses: [], notes: [] });
      if (Number(rest) !== chapters.length) throw new Error(`Capítulo ${rest}`);
    } else if (marker === "d" && chapter) {
      chapter.title = tidy(rest).replace(/:$/, "");
    } else if (marker === "v" && chapter) {
      const [, number, content] = /^(\d+)\s*(.*)$/.exec(rest) ?? [];
      const verse = Number(number);
      if (verse !== chapter.verses.length + 1) {
        throw new Error(`Versículo ${chapters.length}:${number} fora de ordem`);
      }
      const text = content
        .replace(/\\f \+ (.*?)\\f\*/g, (_, note: string) => {
          const read = readNote(verse, note);
          if (read) chapter.notes.push(read);
          return "";
        })
        .replace(/\\rq (.*?)\\rq\*/g, (_, quotation: string) => {
          const read = readQuotation(verse, quotation);
          if (read) chapter.notes.push(read);
          return "";
        })
        // No Salmo 119, a letra hebraica que abre cada estrofe não é texto.
        .replace(/\\add \((.+?)\) ?\\add\*\s*:/g, (_, letter: string) => {
          chapter.notes.push({
            verse,
            text: `Começa a estrofe da letra hebraica ${letter}`,
          });
          return "";
        });
      const clean = tidy(text);
      if (/[\\{}\d]/.test(clean)) throw new Error(`Sobra em: ${clean}`);
      chapter.verses.push(clean);
    }
  }
  return chapters;
}

/** Um versículo por linha, para dar para ler a diferença entre duas edições. */
function bookFile({ title, verses, notes }: ChapterText): string {
  const lines = (items: unknown[]) =>
    items.map((item) => `        ${JSON.stringify(item)},\n`).join("");
  return [
    "    {\n",
    title ? `      title: ${JSON.stringify(title)},\n` : "",
    `      verses: [\n${lines(verses)}      ],\n`,
    notes.length
      ? `      notes: [\n${lines(notes)}      ],\n`
      : "      notes: [],\n",
    "    },\n",
  ].join("");
}

const GENERATED = "// Gerado por scripts/import-bible.ts. Não edite à mão.\n";

const response = await fetch(SOURCE);
if (!response.ok) throw new Error(`${SOURCE} respondeu ${response.status}`);
const files = [...unzip(Buffer.from(await response.arrayBuffer()))]
  .filter(({ name }) => name.endsWith(".usfm"))
  .sort((a, b) => a.name.localeCompare(b.name));

await rm(OUTPUT, { recursive: true, force: true });
await mkdir(OUTPUT, { recursive: true });

const books: Book[] = [];
for (const [position, file] of files.entries()) {
  const code = /\\id (\w+)/.exec(file.text)?.[1];
  const name = /\\toc2 (.*)/.exec(file.text)?.[1].trim();
  if (!name) throw new Error(`Livro sem nome: ${file.name}`);

  let source = file.text;
  for (const fix of FIXES.filter(({ book }) => book === code)) {
    if (source.split(fix.find).length !== 2) {
      throw new Error(`A edição mudou: confira a correção de ${fix.book}`);
    }
    source = source.replace(fix.find, fix.replace);
  }

  const chapters = readBook(source);
  const slug = slugify(name);
  books.push({
    slug,
    name,
    short: SHORT_NAMES[position],
    testament: position < OLD_TESTAMENT_BOOKS ? "old" : "new",
    verses: chapters.map(({ verses }) => verses.length),
  });
  await writeFile(
    new URL(`${slug}.ts`, OUTPUT),
    `${GENERATED}import type { BookText } from "../../types.ts";\n\nexport default {\n  chapters: [\n${chapters.map(bookFile).join("")}  ],\n} satisfies BookText;\n`,
  );
}

const total = {
  books: books.length,
  chapters: books.flatMap(({ verses }) => verses).length,
  verses: books.flatMap(({ verses }) => verses).reduce((sum, n) => sum + n, 0),
};
if (JSON.stringify(total) !== JSON.stringify(EXPECTED)) {
  throw new Error(`Totais inesperados: ${JSON.stringify(total)}`);
}

await writeFile(
  new URL("books.ts", OUTPUT),
  `${GENERATED}import type { Book } from "../../types.ts";\n\nexport const books: Book[] = [\n${books.map((book) => `  ${JSON.stringify(book)},\n`).join("")}];\n`,
);
await writeFile(
  new URL("texts.ts", OUTPUT),
  `${GENERATED}import type { BookText } from "../../types.ts";\n\n/** Cada livro só é carregado quando alguém o abre. */\nexport const bookTexts: Record<string, () => Promise<{ default: BookText }>> = {\n${books.map(({ slug }) => `  ${JSON.stringify(slug)}: () => import("./${slug}.ts"),\n`).join("")}};\n`,
);

// Só agora dá para importar: estes módulos leem os arquivos que acabaram de sair.
const { parseReference } = await import("../bible.ts");
const { passageText } = await import("../bible-text.ts");
const dailyWords: { reference: string; text: string }[] = JSON.parse(
  await readFile(DAILY_WORDS, "utf8"),
);
for (const word of dailyWords) {
  const passage = parseReference(word.reference);
  if (!passage) throw new Error(`Referência inválida: ${word.reference}`);
  word.text = await passageText(passage);
}
await writeFile(DAILY_WORDS, `${JSON.stringify(dailyWords, null, 2)}\n`);

console.log(total, `e ${dailyWords.length} passagens da Palavra do Dia`);
