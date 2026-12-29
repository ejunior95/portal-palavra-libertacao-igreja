import { dateKey, nextOccurrences } from "../agenda.ts";
import type { Worship } from "../types.ts";
import { parseLyrics } from "../worship.ts";
import { specialEvents, weeklyServices } from "./agenda.ts";
import { church } from "./church.ts";

/**
 * EXEMPLO: canções inventadas, que só aparecem em desenvolvimento enquanto a
 * planilha não está em content/worship.
 */
export function sampleWorship(now: Date): Worship {
  const songs = [
    {
      id: "cancao-de-exemplo",
      title: "Canção de exemplo",
      author: "Autor de exemplo",
      videoUrl: "https://www.youtube.com/",
      stanzas: parseLyrics(`
        Aqui entra a primeira linha da canção
        Aqui entra a segunda, um pouco mais comprida que as outras
        Cada linha da planilha vira uma linha na tela
        E a linha em branco separa as estrofes

        Refrão
        Este é o refrão, que todos cantam juntos
        Este é o refrão, com a letra bem grande
        Este é o refrão, que volta no final

        A segunda estrofe começa depois do refrão
        Ela tem o mesmo tamanho da primeira
        Role a tela com o dedo para acompanhar
        Ou mude o tamanho da letra lá em cima

        Refrão

        Ponte
        Aqui vai a ponte
        Ela é mais curta

        Refrão (2x)
      `),
    },
    {
      id: "outro-exemplo",
      title: "Outro exemplo, com um título bem mais comprido",
      stanzas: parseLyrics(`
        Esta canção tem uma estrofe só
        E não tem autor nem vídeo cadastrado
      `),
    },
  ];

  const services = nextOccurrences(
    {
      weekly: weeklyServices,
      special: specialEvents,
      now,
      timeZone: church.timeZone,
    },
    5,
  );
  const schedule = services.map(({ startsAt }, position) => {
    const { id, title } = songs[position % songs.length];
    return { date: dateKey(startsAt, church.timeZone), title, songId: id };
  });
  return { songs, schedule };
}
