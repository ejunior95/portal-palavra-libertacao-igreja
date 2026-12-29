import type { Metadata } from "next";
import Link from "next/link";
import { PassagePicker } from "@/components/bible/PassagePicker";
import { BibleCredit } from "@/components/ui/BibleCredit";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { chapterPath } from "@cepl/core/bible";
import { books } from "@cepl/core/content/bible/books";
import { text } from "@cepl/core/variants";

export const metadata: Metadata = {
  title: "Bíblia",
  description:
    "Leia a Bíblia em português, com notas dos tradutores e explicações simples de cada passagem.",
};

const testaments = [
  { title: "Antigo Testamento", testament: "old" },
  { title: "Novo Testamento", testament: "new" },
] as const;

export default function BibliaPage() {
  return (
    <>
      <PageHeader title="Bíblia">
        Escolha uma passagem para ler e entender melhor.
      </PageHeader>
      <Section className="pt-10 pb-12 md:pt-16 md:pb-16">
        <PassagePicker />
      </Section>
      <Section tone="silver">
        <div className="space-y-14">
          {testaments.map(({ title, testament }) => (
            <div key={testament}>
              <h2 className={text.sectionTitle}>{title}</h2>
              <ul className="mt-6 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-5">
                {books
                  .filter((book) => book.testament === testament)
                  .map((book) => (
                    <li key={book.slug}>
                      <Link
                        href={chapterPath({ book, chapter: 1 })}
                        // São 66 links: buscar todos antes do toque pesaria.
                        prefetch={false}
                        className="flex min-h-12 items-center underline-offset-4 hover:underline"
                      >
                        {book.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          <BibleCredit />
        </div>
      </Section>
    </>
  );
}
