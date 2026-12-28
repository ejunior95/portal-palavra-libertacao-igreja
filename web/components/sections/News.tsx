import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { ListSection } from "@/components/ui/ListSection";
import { Rail } from "@/components/ui/Rail";
import { church } from "@cepl/core/content/church";
import type { NewsItem } from "@cepl/core/types";
import { text } from "@cepl/core/variants";
import { getNews, newsSource } from "@/lib/news";

const SHOWN = 4;

/** Some da home quando não há notícia para mostrar. */
export async function NewsSection() {
  const news = await getNews();
  if (news.length === 0) return null;

  return (
    <ListSection
      title="Notícias do mundo gospel"
      intro={`Seleção do portal ${newsSource.name}.`}
      action={{ label: "Ver todas as notícias", href: "/noticias" }}
    >
      <Rail label="Notícias">
        {news.slice(0, SHOWN).map((item) => (
          <li key={item.id}>
            <NewsCard item={item} />
          </li>
        ))}
      </Rail>
    </ListSection>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  const date = new Intl.DateTimeFormat("pt-BR", {
    timeZone: church.timeZone,
    day: "numeric",
    month: "short",
  }).format(new Date(item.publishedAt));

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-3/2 overflow-hidden rounded-card bg-silver-100">
        {item.image && (
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(width >= 64rem) 19rem, 78vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <h3 className={`mt-4 ${text.cardTitle}`}>
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 group-hover:underline after:absolute after:inset-0"
        >
          {item.title}
        </a>
      </h3>
      <p className="mt-auto flex items-center gap-1 pt-3 text-base text-silver-600">
        {date} · Ler no {item.source}
        <ArrowUpRight aria-hidden className="size-4" />
      </p>
    </article>
  );
}
