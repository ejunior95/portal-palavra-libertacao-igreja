import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cultos",
  description: `Confira os horários e descrições dos cultos da ${siteConfig.name}.`,
};

export default function CultosPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-border bg-gold-light/10 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            title="Horários de culto"
            subtitle="Participe dos nossos encontros semanais e viva momentos de adoração e comunhão."
            centered
          />
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl space-y-6 px-4 md:px-6">
          {siteConfig.services.map((service) => (
            <article
              key={service.id}
              className={`rounded-2xl border p-6 md:p-8 ${
                service.featured
                  ? "border-gold bg-gold-light/10 shadow-sm"
                  : "border-border bg-white"
              }`}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-gold/10 px-3 py-1 text-sm font-medium text-gold-dark">
                      {service.day}
                    </span>
                    {service.featured && (
                      <span className="rounded-full bg-gold px-3 py-1 text-xs font-medium uppercase tracking-wide text-white">
                        Principal
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-foreground md:text-2xl">
                    {service.name}
                  </h2>
                  <p className="mt-2 max-w-2xl text-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <p className="text-3xl font-semibold text-gold-dark md:text-4xl">
                  {service.time}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
