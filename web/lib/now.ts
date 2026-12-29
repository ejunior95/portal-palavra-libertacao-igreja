import { connection } from "next/server";

/**
 * Relógio do servidor. Só para funções com "use cache": numa tela, use getNow().
 *
 * MOCK_NOW="2026-12-31T23:30:00-03:00" simula uma data em desenvolvimento.
 */
export function clock(): Date {
  const mock = process.env.MOCK_NOW;
  return mock ? new Date(mock) : new Date();
}

/**
 * Hora da visita. Quem usa precisa estar dentro de <Suspense>: o resto da
 * página continua estático e só esta parte é calculada a cada acesso.
 */
export async function getNow(): Promise<Date> {
  await connection();
  return clock();
}
