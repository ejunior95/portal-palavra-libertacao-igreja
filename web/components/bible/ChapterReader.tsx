"use client";

import { useRef, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { InsightPanel } from "@/components/ui/InsightPanel";
import { ShareButton } from "@/components/ui/ShareButton";
import {
  findBook,
  findPassage,
  formatReference,
  formatVerses,
  joinVerses,
  MAX_EXPLAINED_VERSES,
  passagePath,
  type Passage,
} from "@cepl/core/bible";
import { shareText } from "@cepl/core/daily-word";
import type { BibleNote, ChapterText } from "@cepl/core/types";
import { markVerses, useVerses } from "./verse-address";

/** Capítulo com um versículo por linha. Tocar num deles abre o que há sobre ele. */
export function ChapterReader({
  slug,
  chapter,
  text: { verses, notes },
  canExplain,
}: {
  slug: string;
  chapter: number;
  text: ChapterText;
  /** O back está configurado, então dá para pedir a explicação da IA. */
  canExplain: boolean;
}) {
  const chosen = findPassage(findBook(slug), chapter, useVerses());
  const inChosen = (number: number) =>
    chosen !== null && number >= chosen.from && number <= chosen.to;

  return (
    <ol className="space-y-1 text-lg leading-relaxed md:text-xl md:leading-relaxed">
      {verses.map((text, index) => {
        const number = index + 1;
        return (
          <Verse
            key={number}
            number={number}
            text={text}
            hasNotes={notes.some(({ verse }) => verse === number)}
            chosen={inChosen(number)}
          >
            {/* Num trecho com vários, o painel vem depois do último. */}
            {chosen?.to === number && (
              <PassagePanel
                // Outro trecho é outra explicação: recomeça do zero.
                key={formatVerses(chosen)}
                passage={chosen}
                text={joinVerses(verses.slice(chosen.from - 1, chosen.to))}
                notes={notes.filter(({ verse }) => inChosen(verse))}
                canExplain={canExplain}
              />
            )}
          </Verse>
        );
      })}
    </ol>
  );
}

function Verse({
  number,
  text,
  hasNotes,
  chosen,
  children,
}: {
  number: number;
  text: string;
  hasNotes: boolean;
  chosen: boolean;
  children: ReactNode;
}) {
  const item = useRef<HTMLLIElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  function toggle() {
    // Quem está marcando um trecho para copiar não quer abrir o painel.
    if (window.getSelection()?.toString()) return;

    // Fechar uma explicação longa logo acima puxaria este versículo para fora da
    // tela. Ele continua onde foi tocado, e o painel aparece inteiro.
    const top = () => item.current?.getBoundingClientRect().top ?? 0;
    const before = top();
    flushSync(() => markVerses(chosen ? "" : `${number}`));
    window.scrollBy(0, top() - before);
    panel.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <li
      ref={item}
      id={`v${number}`}
      className="-mx-3 scroll-mt-[calc(var(--header-h)+1rem)]"
    >
      <p
        onClick={toggle}
        className={`cursor-pointer rounded-control px-3 py-1.5 transition-colors ${
          chosen ? "bg-gold-200/60" : "hover:bg-silver-50"
        }`}
      >
        <button
          type="button"
          aria-expanded={Boolean(children)}
          aria-label={`Versículo ${number}${hasNotes ? ", com nota" : ""}`}
          className="mr-2 cursor-pointer text-base font-semibold text-gold-700"
        >
          {number}
        </button>
        {text || (
          <span className="text-silver-600">
            A Bíblia Livre não traz o texto deste versículo.
          </span>
        )}
        {hasNotes && (
          <span aria-hidden className="text-gold-700">
            *
          </span>
        )}
      </p>
      {children && (
        <div
          ref={panel}
          className="scroll-mb-[calc(var(--tabbar-h)+1rem)] px-3 py-3"
        >
          {children}
        </div>
      )}
    </li>
  );
}

function PassagePanel({
  passage,
  text,
  notes,
  canExplain,
}: {
  passage: Passage;
  text: string;
  notes: BibleNote[];
  canExplain: boolean;
}) {
  const reference = formatReference(passage);
  const length = passage.to - passage.from + 1;
  const share = text && (
    <ShareButton
      tone="outline"
      text={shareText({ reference, text })}
      path={passagePath(passage)}
    />
  );

  return (
    <div className="border-y border-silver-200 py-5 text-base">
      <h2 className="font-display text-2xl">{reference}</h2>
      {notes.length > 0 && (
        <ul className="mt-2 space-y-1 text-silver-600">
          {notes.map(({ verse, word, text: note }) => (
            <li key={`${verse}${word}${note}`}>
              {word && (
                <strong className="font-semibold text-navy-900">
                  “{word}”:{" "}
                </strong>
              )}
              {note}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4">
        {canExplain && text && length <= MAX_EXPLAINED_VERSES ? (
          <InsightPanel
            source={`/bible/${passage.book.slug}/${passage.chapter}/${formatVerses(passage)}/insight`}
            action="Entender"
          >
            {share}
          </InsightPanel>
        ) : (
          share
        )}
      </div>
    </div>
  );
}
