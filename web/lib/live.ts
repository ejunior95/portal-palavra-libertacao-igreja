import { church } from "@cepl/core/content/church";
import { youtubeLiveUrl } from "@cepl/core/links";
import type { LiveStatus } from "@cepl/core/types";

/**
 * Diz se há um culto sendo transmitido agora.
 *
 * Fase 2: consultar a API do YouTube aqui. Nenhuma tela precisa mudar.
 * Até lá, LIVE_MOCK=1 simula uma transmissão para testar o aviso.
 */
export async function getLiveStatus(): Promise<LiveStatus> {
  if (process.env.LIVE_MOCK !== "1") return { state: "offline" };

  const { youtube } = church.social;
  return {
    state: "live",
    title: "Culto da Noite",
    url: youtube ? youtubeLiveUrl(youtube) : "/ao-vivo",
  };
}
