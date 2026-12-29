import type { WorshipSheet } from "../types.ts";

/**
 * Planilha do Google com a canção de cada culto. O README do site explica como
 * montá-la. A letra que faltar nela é buscada no LRCLIB.
 *
 * Ela fica aberta para quem tem o link: não pode ter telefone nem outro dado
 * pessoal. Enquanto for null, o site publicado não mostra canção nenhuma.
 */
export const worshipSheet: WorshipSheet | null = {
  id: "1BgDRbrGgSSxY1xKHxO4ESpy7uGP4gADeNGBWwLrvGPw",
  tab: "953166685",
};
