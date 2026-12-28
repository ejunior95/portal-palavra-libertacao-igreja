import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Sobre",
  description: `Conheça a história, missão e valores da ${siteConfig.name}.`,
};

const valueIcons = [
  (
    <svg key="faith" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m-6-9h12" />
    </svg>
  ),
  (
    <svg key="love" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  (
    <svg key="community" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  (
    <svg key="worship" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
    </svg>
  ),
];

export default function SobrePage() {
  return (
    <div className="bg-white">
      <section className="border-b border-border bg-gold-light/10 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            title="Sobre nós"
            subtitle="Conheça a história e os valores que guiam a nossa comunidade de fé."
          />
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="text-2xl font-semibold text-foreground">Quem somos</h2>
          <p className="mt-4 max-w-3xl text-muted leading-relaxed">
            {siteConfig.about.intro}
          </p>
          <p className="mt-4 max-w-3xl text-muted leading-relaxed">
            {siteConfig.about.history}
          </p>
        </div>
      </section>

      <section className="bg-gold-light/10 py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:px-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Missão</h2>
            <p className="mt-4 text-muted leading-relaxed">
              {siteConfig.about.mission}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Visão</h2>
            <p className="mt-4 text-muted leading-relaxed">
              {siteConfig.about.vision}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="text-2xl font-semibold text-foreground">Nossos valores</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.about.values.map((value, index) => (
              <article
                key={value.title}
                className="rounded-2xl border border-gold/20 bg-white p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-light/40 text-gold-dark">
                  {valueIcons[index]}
                </div>
                <h3 className="mt-4 font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
