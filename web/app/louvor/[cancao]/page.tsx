import { CirclePlay } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { InsightPanel } from "@/components/ui/InsightPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ShareButton } from "@/components/ui/ShareButton";
import { Lyrics } from "@/components/worship/Lyrics";
import { SingMode } from "@/components/worship/SingMode";
import { backUrl } from "@/lib/back";
import { getWorship } from "@/lib/worship";

type Props = PageProps<"/louvor/[cancao]">;

/** Canção nova na planilha ganha a página na primeira visita, sem novo build. */
export async function generateStaticParams() {
  const { songs } = await getWorship();
  // O Next exige pelo menos um endereço. Sem planilha, este dá "não encontrada".
  return songs.length > 0
    ? songs.map(({ id }) => ({ cancao: id }))
    : [{ cancao: "sem-planilha" }];
}

async function readSong(params: Props["params"]) {
  const { cancao } = await params;
  const { songs } = await getWorship();
  return songs.find(({ id }) => id === cancao) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title } = await readSong(params);
  return {
    title,
    description: `Letra de “${title}”, do repertório do Expressão de Louvor.`,
  };
}

export default async function CancaoPage({ params }: Props) {
  const { id, title, author, stanzas, videoUrl } = await readSong(params);
  const hasLyrics = stanzas.length > 0;

  return (
    <>
      <PageHeader title={title}>{author}</PageHeader>
      <Section>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {hasLyrics && (
            <SingMode title={title} stanzas={stanzas} tone="navy" />
          )}
          {videoUrl && (
            <Button href={videoUrl} tone="outline">
              <CirclePlay aria-hidden className="size-5" />
              Ouvir no YouTube
            </Button>
          )}
          <ShareButton
            tone="outline"
            text={`Cante com a gente: “${title}”`}
            path={`/louvor/${id}`}
          />
        </div>

        <div className="mt-10 max-w-3xl text-lg md:mt-14 md:text-xl">
          {hasLyrics ? (
            <Lyrics stanzas={stanzas} />
          ) : (
            <p>A letra ainda não chegou. Volte em breve.</p>
          )}
        </div>

        {hasLyrics && backUrl && (
          <div className="mt-12 max-w-3xl border-t border-silver-200 pt-8">
            <InsightPanel
              source={`/songs/${id}/insight`}
              action="Sobre esta canção"
            />
          </div>
        )}
        <div className="mt-8">
          <ArrowLink href="/louvor">Ver o repertório</ArrowLink>
        </div>
      </Section>
    </>
  );
}
