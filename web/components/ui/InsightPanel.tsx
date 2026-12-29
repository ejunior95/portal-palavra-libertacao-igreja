"use client";

import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PassageLink } from "@/components/bible/PassageLink";
import type { Insight } from "@cepl/core/types";
import { Button } from "./Button";

type State =
  | { step: "closed" | "loading" | "failed" }
  | { step: "ready"; insight: Insight };

/**
 * Explicação escrita pela IA, buscada só quando a pessoa pede. `children` são
 * outros botões, que ficam ao lado do pedido.
 */
export function InsightPanel({
  source,
  action,
  children,
}: {
  /** Endereço da explicação no back, sem o /api. */
  source: string;
  action: string;
  children?: ReactNode;
}) {
  const [state, setState] = useState<State>({ step: "closed" });

  async function load() {
    setState({ step: "loading" });
    try {
      const response = await fetch(`/api${source}`);
      if (!response.ok) throw new Error(response.statusText);
      setState({ step: "ready", insight: await response.json() });
    } catch {
      setState({ step: "failed" });
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {state.step !== "ready" && (
          <Button
            tone="navy"
            onClick={load}
            disabled={state.step === "loading"}
            className="disabled:cursor-wait disabled:opacity-60"
          >
            <Sparkles aria-hidden className="size-5" />
            {state.step === "failed" ? "Tentar de novo" : action}
          </Button>
        )}
        {children}
      </div>

      <div aria-live="polite">
        {state.step === "loading" && (
          <p className="mt-5 animate-pulse">
            Preparando a explicação. Leva alguns segundos.
          </p>
        )}
        {state.step === "failed" && (
          <p className="mt-5">
            Não foi possível trazer a explicação agora. Espere um pouco e tente
            de novo.
          </p>
        )}
      </div>
      {state.step === "ready" && <Answer {...state.insight} />}
    </div>
  );
}

function Answer({ sections, related }: Insight) {
  // O botão que a pessoa tocou some. Sem isto, quem usa teclado ou leitor de tela
  // voltaria para o começo da página.
  const answer = useRef<HTMLDivElement>(null);
  useEffect(() => answer.current?.focus({ preventScroll: true }), []);

  return (
    <div ref={answer} tabIndex={-1} className="mt-6 space-y-6">
      <p className="flex gap-2 text-sm text-silver-600">
        <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0" />
        Escrito por inteligência artificial. Pode ter erros: confira na Bíblia e
        converse com a liderança.
      </p>
      {sections.map(({ title, text }) => (
        <section key={title}>
          <h3 className="font-display text-2xl">{title}</h3>
          <p className="mt-1">{text}</p>
        </section>
      ))}
      {related.length > 0 && (
        <section>
          <h3 className="font-display text-2xl">Leia também</h3>
          <ul className="mt-1 space-y-3">
            {related.map(({ reference, path, text }) => (
              <li key={reference}>
                <PassageLink path={path}>{reference}</PassageLink>
                <p>“{text}”</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
