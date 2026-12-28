import type { Metadata } from "next";
import { VisitSection } from "@/components/sections/Visit";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { church } from "@cepl/core/content/church";
import { text } from "@cepl/core/variants";

export const metadata: Metadata = {
  title: "Quem somos",
  description: `Conheça a história, a missão e os valores da ${church.fullName}.`,
};

export default function SobrePage() {
  const { intro, history, mission, vision, values } = church.about;
  return (
    <>
      <PageHeader title="Quem somos">{church.tagline}</PageHeader>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <p className="font-display text-2xl leading-snug text-pretty md:text-3xl">
            {intro}
          </p>
          <p className={`text-silver-600 ${text.lead}`}>{history}</p>
        </div>
      </Section>

      <Section tone="silver">
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className={text.sectionTitle}>Missão</h2>
            <p className={`mt-4 ${text.lead}`}>{mission}</p>
          </div>
          <div>
            <h2 className={text.sectionTitle}>Visão</h2>
            <p className={`mt-4 ${text.lead}`}>{vision}</p>
          </div>
        </div>
      </Section>

      <Section>
        <h2 className={text.sectionTitle}>O que nos move</h2>
        <dl className="mt-8 grid gap-x-12 border-t border-silver-200 md:grid-cols-2">
          {values.map((value) => (
            <div key={value.title} className="border-b border-silver-200 py-6">
              <dt className="font-display text-2xl text-blue-600">
                {value.title}
              </dt>
              <dd className="mt-1 text-silver-600">{value.description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <VisitSection />
    </>
  );
}
