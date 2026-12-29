import { cacheLife } from "next/cache";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { specialEvents, weeklyServices } from "@cepl/core/content/agenda";
import { church } from "@cepl/core/content/church";
import { worshipSheet } from "@cepl/core/content/worship";
import { sampleWorship } from "@cepl/core/content/worship.sample";
import type { ScheduledSong, Worship } from "@cepl/core/types";
import { readWorship, upcomingSongs } from "@cepl/core/worship";
import { clock } from "./now";

const NOTHING: Worship = { songs: [], schedule: [] };

/**
 * Repertório e canções dos próximos cultos, relidos da planilha a cada 5 minutos.
 * Leia fora do <Suspense>: assim a leitura fica guardada junto com a página.
 *
 * Se a planilha falhar com o site no ar, o erro sobe de propósito: o Next segue
 * mostrando a última página que deu certo. No build não há página anterior, então
 * ela sai sem canções e tenta de novo logo depois.
 */
export async function getWorship(): Promise<Worship> {
  "use cache";
  if (!worshipSheet) {
    cacheLife("max");
    return process.env.NODE_ENV === "development"
      ? sampleWorship(clock())
      : NOTHING;
  }

  try {
    const { songs, schedule } = await readWorship(
      worshipSheet,
      AbortSignal.timeout(8_000),
    );
    cacheLife({ revalidate: 5 * 60 });
    // Sem as datas que já passaram, a página sabe se há o que mostrar.
    return { songs, schedule: nextSongs(schedule, clock()) };
  } catch (error) {
    if (process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) throw error;
    console.error(error);
    cacheLife({ revalidate: 60 });
    return NOTHING;
  }
}

export const nextSongs = (schedule: ScheduledSong[], now: Date) =>
  upcomingSongs({
    schedule,
    weekly: weeklyServices,
    special: specialEvents,
    now,
    timeZone: church.timeZone,
  });
