import type { Metadata } from "next";
import { NewsCard } from "@/components/sections/News";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { text } from "@cepl/core/variants";
import { getNews, newsSource } from "@/lib/news";

export const metadata: Metadata = {
  title: "Notícias",
  description: `O que acontece no mundo gospel, pelo portal ${newsSource.name}.`,
};

export default async function NoticiasPage() {
  const news = await getNews();
  return (
    <>
      <PageHeader title="Notícias do mundo gospel">
        Seleção do portal {newsSource.name}. A leitura completa é no site deles.
      </PageHeader>
      <Section>
        {news.length > 0 ? (
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((item) => (
              <li key={item.id}>
                <NewsCard item={item} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="max-w-xl">
            <p className={text.lead}>
              Não há notícias para mostrar agora. Enquanto isso, leia direto no
              portal.
            </p>
            <Button href={newsSource.url} tone="navy" className="mt-6">
              Ir para o {newsSource.name}
            </Button>
          </div>
        )}
      </Section>
    </>
  );
}
