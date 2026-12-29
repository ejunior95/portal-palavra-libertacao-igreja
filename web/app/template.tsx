"use client";

import { useEffect, useState, ViewTransition, type ReactNode } from "react";
import { desktopMotion } from "@/components/motion/use-scene";

/** Vira verdadeiro depois da primeira página, que o servidor já entregou pronta. */
let opened = false;

/**
 * Troca suave de páginas no computador. O desenho dela está no motion.css.
 *
 * Basta <ViewTransition> existir na página para o React animar a troca, e aí ele
 * pode esperar fontes e imagens. Por isso, no celular, ele nem entra. A primeira
 * página também fica sem: colocá-lo depois de pronta a montaria outra vez.
 */
export default function Template({ children }: { children: ReactNode }) {
  const [animated] = useState(
    () => opened && window.matchMedia(desktopMotion).matches,
  );
  useEffect(() => {
    opened = true;
  }, []);

  // O nome basta para a página sair e voltar animada, quando a outra aciona a
  // troca. Sem ele, a tela ficaria branca por um instante.
  if (!animated) {
    return (
      <div className="desktop:[view-transition-class:page] desktop:[view-transition-name:first-page]">
        {children}
      </div>
    );
  }
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {/* Um bloco só: sem ele, cada seção da página seria animada à parte. */}
      <div>{children}</div>
    </ViewTransition>
  );
}
