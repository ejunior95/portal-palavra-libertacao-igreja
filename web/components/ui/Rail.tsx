import type { ReactNode } from "react";

/**
 * Lista horizontal que encaixa item a item no celular e vira uma linha de
 * colunas no desktop. No app, equivale a um FlatList horizontal.
 */
export function Rail({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <ul
      aria-label={label}
      // Sem isto, quem usa teclado não consegue rolar uma lista sem links.
      tabIndex={0}
      className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 *:w-[78%] *:max-w-72 *:shrink-0 *:snap-start md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:overflow-visible lg:px-0 lg:*:w-auto lg:*:max-w-none desktop:*:deal"
    >
      {children}
    </ul>
  );
}
