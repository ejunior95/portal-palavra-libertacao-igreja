import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ChapterReader } from "@/components/bible/ChapterReader";
import { PassagePicker } from "@/components/bible/PassagePicker";
import { BibleCredit } from "@/components/ui/BibleCredit";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import {
  chapterPath,
  findBook,
  joinVerses,
  neighborChapters,
  parseReference,
  type ChapterRef,
} from "@cepl/core/bible";
import { loadChapter } from "@cepl/core/bible-text";
import { dailyWords } from "@cepl/core/content/daily-words";
import { backUrl } from "@/lib/back";

type Props = PageProps<"/biblia/[livro]/[capitulo]">;

/**
 * O build gera os capítulos da Palavra do Dia, que são os mais visitados. Os
 * outros nascem na primeira visita e ficam guardados.
 */
export function generateStaticParams() {
  const chapters = dailyWords.flatMap(({ reference }) => {
    const passage = parseReference(reference);
    return passage ? [chapterPath(passage)] : [];
  });
  return [...new Set(chapters)].map((path) => {
    const [livro, capitulo] = path.split("/").slice(-2);
    return { livro, capitulo };
  });
}

async function readPlace(params: Props["params"]): Promise<ChapterRef> {
  const { livro, capitulo } = await params;
  const book = findBook(livro);
  // Só a forma "3": "03" e "3.0" seriam endereços repetidos do mesmo capítulo.
  const chapter = /^[1-9]\d*$/.test(capitulo) ? Number(capitulo) : 0;
  if (!book?.verses[chapter - 1]) notFound();
  return { book, chapter };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const place = await readPlace(params);
  const { verses } = await loadChapter(place);
  return {
    title: `${place.book.name} ${place.chapter}`,
    description: joinVerses(verses.slice(0, 1)),
  };
}

export default async function CapituloPage({ params }: Props) {
  const place = await readPlace(params);
  const { book, chapter } = place;
  const text = await loadChapter(place);
  const { previous, next } = neighborChapters(place);

  return (
    <>
      <PageHeader title={`${book.name} ${chapter}`}>{text.title}</PageHeader>
      <Section className="pt-8 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-20">
          <aside
            aria-label="Escolher outra passagem"
            className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:order-last"
          >
            <PassagePicker slug={book.slug} chapter={chapter} />
          </aside>
          <div className="max-w-3xl">
            <ChapterReader
              slug={book.slug}
              chapter={chapter}
              text={text}
              canExplain={Boolean(backUrl)}
            />
            <nav
              aria-label="Capítulos"
              className="mt-12 flex flex-wrap justify-between gap-x-4 border-t border-silver-200 pt-4"
            >
              <ChapterLink place={previous}>
                <ArrowLeft aria-hidden className="size-5 shrink-0" />
              </ChapterLink>
              <ChapterLink place={next} forward>
                <ArrowRight aria-hidden className="size-5 shrink-0" />
              </ChapterLink>
            </nav>
            <div className="mt-8">
              <BibleCredit />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

function ChapterLink({
  place,
  forward = false,
  children,
}: {
  place: ChapterRef | null;
  forward?: boolean;
  children: ReactNode;
}) {
  // Nas pontas da Bíblia sobra só um dos lados, e ele continua no lugar.
  if (!place) return <span />;
  return (
    <Link
      href={chapterPath(place)}
      className={`flex min-h-12 items-center gap-2 font-semibold text-blue-600 underline-offset-4 hover:underline ${
        forward ? "ml-auto flex-row-reverse" : ""
      }`}
    >
      {children}
      {place.book.name} {place.chapter}
    </Link>
  );
}
