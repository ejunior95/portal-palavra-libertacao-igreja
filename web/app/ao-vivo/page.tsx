import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { SocialIcon } from "@/components/brand/Logo";
import { OccurrenceCard } from "@/components/sections/UpcomingAgenda";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SetupNote } from "@/components/ui/SetupNote";
import { nextOccurrences } from "@cepl/core/agenda";
import { specialEvents, weeklyServices } from "@cepl/core/content/agenda";
import { church } from "@cepl/core/content/church";
import { youtubeUrl } from "@cepl/core/links";
import { text } from "@cepl/core/variants";
import { getLiveStatus } from "@/lib/live";
import { getNow } from "@/lib/now";

export const metadata: Metadata = {
  title: "Ao vivo",
  description: `Assista aos cultos da ${church.fullName} ao vivo.`,
};

export default function AoVivoPage() {
  const { youtube } = church.social;
  return (
    <>
      <PageHeader title="Culto ao vivo">
        Não pode vir hoje? Participe de onde estiver.
      </PageHeader>
      <Suspense fallback={<div className="min-h-96" />}>
        <Player />
        <Section tone="silver">
          <BroadcastsHeading />
          <Suspense fallback={<div className="min-h-72" />}>
            <NextBroadcasts />
          </Suspense>
          <div className="mt-10">
            {youtube ? (
              <Button href={youtubeUrl(youtube)} tone="navy" size="lg">
                <SocialIcon network="youtube" className="size-6" />
                Abrir canal no YouTube
              </Button>
            ) : (
              <SetupNote>
                O botão do canal aparece aqui. Falta o nome dele: preencha{" "}
                <strong>social.youtube</strong> em packages/core/content/church.ts.
              </SetupNote>
            )}
          </div>
        </Section>
      </Suspense>
    </>
  );
}

async function BroadcastsHeading() {
  const live = await getLiveStatus();
  if (live.state === "live") {
    return <h2 className={text.sectionTitle}>Próximas transmissões</h2>;
  }
  return (
    <>
      <h2 className={text.sectionTitle}>Nenhum culto no ar agora</h2>
      <p className={`mt-3 text-silver-600 ${text.lead}`}>
        Volte nestes dias para assistir com a gente:
      </p>
    </>
  );
}

/** Só aparece durante a transmissão. */
async function Player() {
  const live = await getLiveStatus();
  if (live.state === "offline") return null;

  return (
    <Section>
      <h2 className={text.sectionTitle}>{live.title}</h2>
      {live.videoId && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${live.videoId}`}
          title={live.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="mt-8 aspect-video w-full rounded-card bg-navy-950"
        />
      )}
      {live.url.startsWith("http") && (
        <Button href={live.url} tone="live" size="lg" className="mt-6">
          Assistir no YouTube
          <ArrowUpRight aria-hidden className="size-5" />
        </Button>
      )}
    </Section>
  );
}

async function NextBroadcasts() {
  const now = await getNow();
  const items = nextOccurrences(
    {
      weekly: weeklyServices.filter((service) => service.livestream),
      special: specialEvents.filter((event) => event.livestream),
      now,
      timeZone: church.timeZone,
    },
    4,
  )
    // O culto que já começou não é "próximo".
    .filter((item) => item.startsAt > now)
    .slice(0, 3);
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, position) => (
        <li key={item.id}>
          <OccurrenceCard item={item} now={now} highlight={position === 0} />
        </li>
      ))}
    </ul>
  );
}
