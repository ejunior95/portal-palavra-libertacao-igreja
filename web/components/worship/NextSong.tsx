import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { describeOccurrence } from "@cepl/core/agenda";
import { church } from "@cepl/core/content/church";
import { formatDateKey } from "@cepl/core/daily-word";
import type { Song } from "@cepl/core/types";
import type { UpcomingSong } from "@cepl/core/worship";
import { SingMode } from "./SingMode";

/** Canção do próximo culto, com o botão de cantar. */
export function NextSong({
  next: { date, title, service },
  song,
  now,
}: {
  next: UpcomingSong;
  /** Falta quando o título marcado não está no repertório. */
  song?: Song;
  now: Date;
}) {
  const when = service
    ? `${describeOccurrence(service, now, church.timeZone).sentence} · ${service.title}`
    : formatDateKey(date, true);

  return (
    <Card
      tone="navy"
      className="gap-6 text-white md:flex-row md:items-end md:justify-between md:p-8"
    >
      <div>
        <p className="font-semibold text-gold-300 first-letter:uppercase">
          {when}
        </p>
        <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
          {title}
        </h3>
        {song?.author && <p className="mt-1 text-silver-300">{song.author}</p>}
        {!song?.stanzas.length && (
          <p className="mt-3 text-silver-300">A letra ainda não chegou.</p>
        )}
      </div>
      {song && song.stanzas.length > 0 && (
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <SingMode title={title} stanzas={song.stanzas} />
          <Button href={`/louvor/${song.id}`} tone="outlineOnNavy">
            Ver a letra
          </Button>
        </div>
      )}
    </Card>
  );
}
