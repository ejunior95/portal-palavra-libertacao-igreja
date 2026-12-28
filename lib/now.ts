import { connection } from "next/server";

/**
 * Hora da visita. Quem usa precisa estar dentro de <Suspense>: o resto da
 * página continua estático e só esta parte é calculada a cada acesso.
 *
 * MOCK_NOW="2026-12-31T23:30:00-03:00" simula uma data em desenvolvimento.
 */
export async function getNow(): Promise<Date> {
  await connection();
  const mock = process.env.MOCK_NOW;
  return mock ? new Date(mock) : new Date();
}
