import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/site-config";

export function AboutPreview() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          title="Quem somos"
          subtitle="Uma comunidade de fé dedicada a compartilhar o Evangelho e acolher a todos."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
          <p className="text-muted leading-relaxed">{siteConfig.about.intro}</p>
          <p className="text-muted leading-relaxed">
            {siteConfig.about.history} Acreditamos que cada pessoa tem um
            propósito em Deus e estamos aqui para caminhar junto nessa jornada
            de fé.
          </p>
        </div>
        <Link
          href="/sobre"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-gold-dark transition-colors hover:text-gold"
        >
          Saiba mais sobre nós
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
    </section>
  );
}
