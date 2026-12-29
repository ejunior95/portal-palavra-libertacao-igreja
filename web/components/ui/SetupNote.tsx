import type { ReactNode } from "react";

/** Lembrete de dado que falta cadastrar. Nunca aparece no site publicado. */
export function SetupNote({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <p className="rounded-card border-2 border-dashed border-silver-500 bg-white p-6 wrap-anywhere text-silver-600">
      {children}
    </p>
  );
}
