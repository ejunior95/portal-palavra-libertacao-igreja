import type { ReactNode } from "react";
import { DoveMark } from "@/components/brand/Logo";
import { text } from "@cepl/core/variants";
import { Container } from "./Section";

/** Abertura das páginas internas. Passa por baixo do cabeçalho do site. */
export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div
      data-surface="navy"
      className="relative isolate overflow-hidden bg-navy-900 pt-[calc(var(--header-h)+2.5rem)] pb-12 text-white md:pt-[calc(var(--header-h)+4rem)] md:pb-16"
    >
      <DoveMark className="absolute -right-16 -bottom-24 -z-10 w-80 text-navy-800 md:right-0 md:w-[30rem]" />
      <Container>
        <h1 className={text.pageTitle}>{title}</h1>
        {children && (
          <p className={`mt-4 max-w-2xl text-silver-300 ${text.lead}`}>
            {children}
          </p>
        )}
      </Container>
    </div>
  );
}
