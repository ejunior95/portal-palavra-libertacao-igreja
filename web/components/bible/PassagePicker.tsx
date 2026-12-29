"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { chapterPath, findBook, passagePath } from "@cepl/core/bible";
import { books } from "@cepl/core/content/bible/books";
import { goToVerses } from "./verse-address";

const upTo = (count: number) =>
  Array.from({ length: count }, (_, index) => index + 1);

/** Escolha de livro, capítulo e versículo. Sem versículo, abre o capítulo todo. */
export function PassagePicker({
  slug = books[0].slug,
  chapter = 1,
}: {
  slug?: string;
  chapter?: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [choice, setChoice] = useState({ slug, chapter, verse: 0 });
  const book = findBook(choice.slug)!;

  // O Next guarda esta página montada. Quem voltar para ela vê de novo o capítulo
  // em que está, e não o que escolheu para sair.
  useLayoutEffect(
    () => () => setChoice({ slug, chapter, verse: 0 }),
    [slug, chapter],
  );

  function open(event: SubmitEvent) {
    event.preventDefault();
    const { chapter, verse } = choice;
    const path = chapterPath({ book, chapter });

    if (pathname === path) {
      goToVerses(verse ? `${verse}` : "");
    } else {
      router.push(
        verse ? passagePath({ book, chapter, from: verse, to: verse }) : path,
      );
    }
  }

  return (
    <div className="@container">
      <form
        onSubmit={open}
        className="grid grid-cols-2 gap-4 @2xl:grid-cols-[2fr_1fr_1fr_auto] @2xl:items-end"
      >
        <Select
          label="Livro"
          value={choice.slug}
          onChange={({ target }) =>
            setChoice({ slug: target.value, chapter: 1, verse: 0 })
          }
          className="col-span-2 @2xl:col-span-1"
        >
          <optgroup label="Antigo Testamento">{options("old")}</optgroup>
          <optgroup label="Novo Testamento">{options("new")}</optgroup>
        </Select>
        <Select
          label="Capítulo"
          value={choice.chapter}
          onChange={({ target }) =>
            setChoice({ ...choice, chapter: Number(target.value), verse: 0 })
          }
        >
          {upTo(book.verses.length).map((number) => (
            <option key={number}>{number}</option>
          ))}
        </Select>
        <Select
          label="Versículo"
          value={choice.verse}
          onChange={({ target }) =>
            setChoice({ ...choice, verse: Number(target.value) })
          }
        >
          <option value={0}>Todos</option>
          {upTo(book.verses[choice.chapter - 1]).map((number) => (
            <option key={number}>{number}</option>
          ))}
        </Select>
        <Button
          type="submit"
          tone="navy"
          className="col-span-2 min-w-full @2xl:col-span-1 @2xl:min-w-28"
        >
          Ler
        </Button>
      </form>
    </div>
  );
}

const options = (testament: "old" | "new") =>
  books
    .filter((book) => book.testament === testament)
    .map(({ slug, name }) => (
      <option key={slug} value={slug}>
        {name}
      </option>
    ));
