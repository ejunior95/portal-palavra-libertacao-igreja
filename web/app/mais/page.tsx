import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { moreItems } from "@cepl/core/navigation";
import { text } from "@cepl/core/variants";

export const metadata: Metadata = { title: "Mais" };

export default function MaisPage() {
  return (
    <>
      <PageHeader title="Mais" />
      <Section className="pt-6 md:pt-10">
        <ul className="divide-y divide-silver-200">
          {moreItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className="group flex items-center gap-4 py-5"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-control bg-navy-900 text-gold-300">
                  <Icon name={item.icon} className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block ${text.cardTitle}`}>
                    {item.label}
                  </span>
                  <span className="block text-silver-600">{item.hint}</span>
                </span>
                <ChevronRight
                  aria-hidden
                  className="size-5 shrink-0 text-silver-500 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
        <h2 className="mt-10 font-display text-2xl">Acompanhe a igreja</h2>
        <div className="mt-2">
          <SocialLinks />
        </div>
      </Section>
    </>
  );
}
