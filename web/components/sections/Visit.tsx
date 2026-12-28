import { Navigation } from "lucide-react";
import { MapPreview } from "@/components/ui/MapPreview";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { addressLines, fullAddress } from "@cepl/core/content/church";
import { directionsUrl } from "@cepl/core/links";
import { text } from "@cepl/core/variants";

export function VisitSection({
  title = "Venha nos visitar",
}: {
  title?: string;
}) {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 className={text.sectionTitle}>{title}</h2>
          <address className={`mt-4 not-italic ${text.lead}`}>
            {addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>
          <Button
            href={directionsUrl(fullAddress)}
            tone="navy"
            size="lg"
            className="mt-6"
          >
            <Navigation aria-hidden className="size-5" />
            Traçar rota
          </Button>
        </div>
        <MapPreview />
      </div>
    </Section>
  );
}
