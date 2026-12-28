import type { ReactNode } from "react";
import { text } from "@cepl/core/variants";
import { ArrowLink } from "./ArrowLink";
import { Section } from "./Section";

/** Seção com lista e link para a página completa, como agenda e notícias. */
export function ListSection({
  title,
  intro,
  action,
  children,
}: {
  title: string;
  intro: string;
  action: { label: string; href: string };
  children: ReactNode;
}) {
  return (
    <Section>
      <div className="grid gap-x-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 className={text.sectionTitle}>{title}</h2>
          <p className={`mt-3 text-silver-600 ${text.lead}`}>{intro}</p>
        </div>
        {/* No celular o link vem depois da lista. */}
        <div className="order-last mt-4 md:order-none md:mt-0">
          <ArrowLink href={action.href}>{action.label}</ArrowLink>
        </div>
        <div className="mt-8 min-w-0 md:col-span-2 md:mt-10">{children}</div>
      </div>
    </Section>
  );
}
