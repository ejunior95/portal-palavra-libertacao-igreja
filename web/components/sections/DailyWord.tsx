import { Suspense } from "react";
import { DoveMark } from "@/components/brand/Logo";
import { LitText } from "@/components/motion/LitText";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { BibleCredit } from "@/components/ui/BibleCredit";
import { Container } from "@/components/ui/Section";
import { ShareButton } from "@/components/ui/ShareButton";
import { dateKey } from "@cepl/core/agenda";
import { parseReference, passagePath } from "@cepl/core/bible";
import { church } from "@cepl/core/content/church";
import { dailyWords } from "@cepl/core/content/daily-words";
import { formatDateKey, shareText, wordForDate } from "@cepl/core/daily-word";
import { verseSize } from "@cepl/core/variants";
import { getNow } from "@/lib/now";

/** Passagem de hoje. Na home é uma seção; em /palavra, a abertura da página. */
export function DailyWord({ page = false }: { page?: boolean }) {
  const Title = page ? "h1" : "h2";
  return (
    <section
      data-surface="navy"
      // Com overflow-hidden, a pomba se moveria com a rolagem desta seção, que
      // não rola, e ficaria parada.
      className={`relative isolate overflow-clip bg-navy-900 text-white ${
        page
          ? "pt-[calc(var(--header-h)+2.5rem)] pb-16 md:pt-[calc(var(--header-h)+4rem)] md:pb-24"
          : "py-20 md:py-28"
      }`}
    >
      <DoveMark className="absolute -right-24 -bottom-20 -z-10 w-[26rem] text-navy-800 md:-right-10 md:-bottom-32 md:w-[44rem] desktop:drift" />
      <Container>
        <Title className="font-display text-2xl text-gold-300 md:text-3xl">
          Palavra do dia
        </Title>
        <Suspense fallback={<div className="min-h-96" />}>
          <Today page={page} />
        </Suspense>
      </Container>
    </section>
  );
}

async function Today({ page }: { page: boolean }) {
  const today = dateKey(await getNow(), church.timeZone);
  const word = wordForDate(dailyWords, today);
  const passage = parseReference(word.reference);
  const quote = `“${word.text}”`;

  return (
    <>
      <p className="mt-1 text-silver-300 first-letter:uppercase">
        {formatDateKey(today, true)}
      </p>
      <figure className="mt-8 max-w-4xl md:mt-10">
        <blockquote
          className={`font-display text-pretty ${verseSize(word.text.length)}`}
        >
          {/* Em /palavra ela já abre na tela: não há rolagem para acendê-la. */}
          {page ? quote : <LitText>{quote}</LitText>}
        </blockquote>
        <figcaption className="mt-6 text-lg font-semibold text-gold-300">
          {word.reference}
        </figcaption>
      </figure>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <ShareButton text={shareText(word)} path="/palavra" />
        {passage && (
          <ArrowLink href={passagePath(passage)} onNavy>
            Ler o capítulo
          </ArrowLink>
        )}
        {!page && (
          <ArrowLink href="/palavra" onNavy>
            Dias anteriores
          </ArrowLink>
        )}
      </div>
      <div className="mt-10">
        <BibleCredit onNavy />
      </div>
    </>
  );
}
