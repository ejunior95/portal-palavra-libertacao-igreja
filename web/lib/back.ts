/**
 * Endereço do back, que o site expõe em /api (ver rewrites no next.config.ts).
 * Sem BACK_URL em produção fica vazio, e o site esconde o que depende da IA.
 */
export const backUrl = (
  process.env.BACK_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:3001" : "")
).replace(/\/$/, "");
