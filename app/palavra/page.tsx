import type { Metadata } from "next";
import { Suspense } from "react";
import { DailyWord } from "@/components/sections/DailyWord";
import { Section } from "@/components/ui/Section";
import { dateKey } from "@/core/agenda";
import { church } from "@/core/content/church";
import { dailyWords } from "@/core/content/daily-words";
import { formatDateKey, previousWords } from "@/core/daily-word";
import { text } from "@/core/variants";
import { getNow } from "@/lib/now";

const DAYS_SHOWN = 7;

export const metadata: Metadata = {
  title: "Palavra do dia",
  description: "Uma passagem bíblica por dia para ler, meditar e compartilhar.",
};

export default function PalavraPage() {
  return (
    <>
      <DailyWord page />
      <Section>
        <h2 className={text.sectionTitle}>Dias anteriores</h2>
        <Suspense fallback={<div className="min-h-screen" />}>
          <PreviousDays />
        </Suspense>
      </Section>
    </>
  );
}

async function PreviousDays() {
  const today = dateKey(await getNow(), church.timeZone);
  return (
    <ul className="mt-8 divide-y divide-silver-200 border-y border-silver-200">
      {previousWords(dailyWords, today, DAYS_SHOWN).map((word) => (
        <li
          key={word.date}
          className="grid gap-3 py-8 md:grid-cols-[16rem_1fr] md:gap-10"
        >
          <time dateTime={word.date} className="text-silver-600">
            {formatDateKey(word.date)}
          </time>
          <figure>
            <blockquote className="max-w-3xl font-display text-2xl leading-snug text-pretty">
              “{word.text}”
            </blockquote>
            <figcaption className="mt-3 font-semibold text-gold-700">
              {word.reference}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
