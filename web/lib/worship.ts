import { cacheLife } from "next/cache";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { specialEvents, weeklyServices } from "@cepl/core/content/agenda";
import { church } from "@cepl/core/content/church";
import { worshipSheet } from "@cepl/core/content/worship";
import { sampleWorship } from "@cepl/core/content/worship.sample";
import { findLyrics } from "@cepl/core/lyrics";
import type { ScheduledSong, Song, Worship } from "@cepl/core/types";
import { readWorship, upcomingSongs } from "@cepl/core/worship";
import { clock } from "./now";

const MONTH = 30 * 24 * 60 * 60;
const LYRICS_FOUND = { revalidate: MONTH, expire: 2 * MONTH };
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
    return {
      songs: await Promise.all(songs.map(withLyrics)),
      // Sem as datas que já passaram, a página sabe se há o que mostrar.
      schedule: nextSongs(schedule, clock()),
    };
  } catch (error) {
    if (process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) throw error;
    console.error(error);
    cacheLife({ revalidate: 60 });
    return NOTHING;
  }
}

/** A letra da planilha vale mais que a da busca. */
async function withLyrics(song: Song): Promise<Song> {
  if (song.stanzas.length > 0) return song;
  return { ...song, stanzas: await searchLyrics(song.title, song.author) };
}

/**
 * Letra achada fica guardada por um mês, para não sumir se o LRCLIB cair. A que não
 * foi achada é procurada de novo de hora em hora. O cache é o "remote" porque o comum
 * vive na memória, que a Vercel apaga.
 */
async function searchLyrics(title: string, author?: string) {
  "use cache: remote";
  try {
    const stanzas = await findLyrics(
      { title, author },
      AbortSignal.timeout(8_000),
    );
    cacheLife(stanzas.length > 0 ? LYRICS_FOUND : { revalidate: 60 * 60 });
    return stanzas;
  } catch (error) {
    // Sem esta letra a página ainda serve, e a planilha continua atualizando.
    console.error(error);
    cacheLife({ revalidate: 60 });
    return [];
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
