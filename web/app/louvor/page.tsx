import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SetupNote } from "@/components/ui/SetupNote";
import { NextSong } from "@/components/worship/NextSong";
import { worshipSheet } from "@cepl/core/content/worship";
import { formatDateKey } from "@cepl/core/daily-word";
import type { Worship } from "@cepl/core/types";
import { text } from "@cepl/core/variants";
import { getNow } from "@/lib/now";
import { getWorship, nextSongs } from "@/lib/worship";

export const metadata: Metadata = {
  title: "Cante com Expressão de Louvor",
  description:
    "A canção de cada culto, com a letra para ensaiar em casa e cantar com a igreja.",
};

export default async function LouvorPage() {
  const worship = await getWorship();
  const songs = worship.songs.toSorted((a, b) =>
    a.title.localeCompare(b.title, "pt-BR"),
  );

  return (
    <>
      <PageHeader title="Cante com Expressão de Louvor">
        A cada culto escolhemos uma canção. Se sentir no coração, suba ao altar
        e cante com a gente, com a letra no seu celular.
      </PageHeader>

      <Section>
        {!worshipSheet && (
          <div className="mb-10">
            <SetupNote>
              Estas canções são de exemplo. Para mostrar as da igreja, preencha{" "}
              <strong>packages/core/content/worship.ts</strong>.
            </SetupNote>
          </div>
        )}
        <Suspense fallback={<div className="min-h-[36rem]" />}>
          <Upcoming {...worship} />
        </Suspense>
      </Section>

      {songs.length > 0 && (
        <Section tone="silver">
          <h2 className={text.sectionTitle}>Repertório</h2>
          <ul className="mt-6 grid border-t border-silver-200 md:grid-cols-2 md:gap-x-10">
            {songs.map(({ id, title, author }) => (
              <li key={id} className="border-b border-silver-200">
                <Link
                  href={`/louvor/${id}`}
                  className="group flex h-full items-center gap-4 py-4"
                >
                  <span className="min-w-0 flex-1">
                    <span className={`block ${text.cardTitle}`}>{title}</span>
                    {author && (
                      <span className="block text-silver-600">{author}</span>
                    )}
                  </span>
                  <ChevronRight
                    aria-hidden
                    className="size-5 shrink-0 text-silver-500 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}

async function Upcoming({ songs, schedule }: Worship) {
  const now = await getNow();
  const [next, ...later] = nextSongs(schedule, now);

  return (
    <>
      <h2 className={text.sectionTitle}>Próxima canção</h2>
      <div className="mt-6 md:mt-8">
        {next ? (
          <NextSong
            next={next}
            song={songs.find(({ id }) => id === next.songId)}
            now={now}
          />
        ) : (
          <p className={text.lead}>
            A canção do próximo culto ainda não foi escolhida. Volte em breve.
          </p>
        )}
      </div>
      {later.length > 0 && (
        <>
          <h3 className="mt-12 font-display text-2xl">Depois dela</h3>
          <ul className="mt-3 divide-y divide-silver-200 border-y border-silver-200">
            {later.map(({ date, title, songId }) => (
              <li
                key={date + title}
                className="flex min-h-12 flex-col justify-center py-3 sm:flex-row sm:items-center sm:justify-start sm:gap-6"
              >
                <span className="shrink-0 text-silver-600 first-letter:uppercase sm:w-72">
                  {formatDateKey(date, true)}
                </span>
                {songId ? (
                  <Link
                    href={`/louvor/${songId}`}
                    className="font-semibold text-blue-600 underline-offset-4 hover:underline"
                  >
                    {title}
                  </Link>
                ) : (
                  <span className="font-semibold">{title}</span>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
