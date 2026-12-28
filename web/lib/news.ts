import { sampleNews } from "@cepl/core/content/news.sample";
import type { NewsItem } from "@cepl/core/types";

export const newsSource = { name: "Guiame", url: "https://guiame.com.br" };

/**
 * Notícias do mundo gospel, da mais nova para a mais antiga.
 *
 * Fase 2: ler o RSS do Guiame aqui. Nenhuma tela precisa mudar.
 * Até lá, a amostra aparece só em desenvolvimento.
 */
export async function getNews(): Promise<NewsItem[]> {
  return process.env.NODE_ENV === "development" ? sampleNews : [];
}
