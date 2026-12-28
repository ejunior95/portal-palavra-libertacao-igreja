import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/site-config";

export function SchedulePreview() {
  const featuredServices = siteConfig.services.filter((s) => s.featured);

  return (
    <section className="bg-gold-light/10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          title="Horários de culto"
          subtitle="Participe dos nossos encontros e viva momentos especiais de adoração."
          centered
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="rounded-2xl border border-gold/20 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-medium uppercase tracking-wide text-gold-dark">
                {service.day}
              </p>
              <p className="mt-2 text-2xl font-semibold text-foreground">
                {service.time}
              </p>
              <h3 className="mt-3 font-semibold text-foreground">
                {service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/cultos"
            className="inline-flex items-center gap-2 text-sm font-medium text-gold-dark transition-colors hover:text-gold"
          >
            Ver todos os horários
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
