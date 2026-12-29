import { Suspense } from "react";
import { ListSection } from "@/components/ui/ListSection";
import { NextSong } from "@/components/worship/NextSong";
import type { Worship } from "@cepl/core/types";
import { getNow } from "@/lib/now";
import { getWorship, nextSongs } from "@/lib/worship";

/** Some da home quando não há canção marcada. */
export async function WorshipSection() {
  const worship = await getWorship();
  if (worship.schedule.length === 0) return null;

  return (
    <ListSection
      title="Cante com Expressão de Louvor"
      intro="Se sentir no coração, suba ao altar e cante com a gente."
      action={{ label: "Ver o repertório", href: "/louvor" }}
    >
      <Suspense fallback={<div className="min-h-72 md:min-h-44" />}>
        <Next {...worship} />
      </Suspense>
    </ListSection>
  );
}

async function Next({ songs, schedule }: Worship) {
  const now = await getNow();
  const [next] = nextSongs(schedule, now);
  if (!next) return <p>A canção do próximo culto ainda não foi escolhida.</p>;
  return (
    <NextSong
      next={next}
      song={songs.find(({ id }) => id === next.songId)}
      now={now}
    />
  );
}
