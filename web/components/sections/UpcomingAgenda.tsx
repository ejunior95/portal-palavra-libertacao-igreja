import { MapPin, Radio } from "lucide-react";
import { Suspense } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ListSection } from "@/components/ui/ListSection";
import { Rail } from "@/components/ui/Rail";
import {
  describeOccurrence,
  isHappening,
  nextOccurrences,
} from "@cepl/core/agenda";
import { specialEvents, weeklyServices } from "@cepl/core/content/agenda";
import { church } from "@cepl/core/content/church";
import type { Occurrence } from "@cepl/core/types";
import { text } from "@cepl/core/variants";
import { getNow } from "@/lib/now";

const SHOWN = 4;

export function UpcomingAgenda() {
  return (
    <ListSection
      title="Nossa agenda"
      intro="Nossos próximos encontros. Venha como você está."
      action={{ label: "Ver agenda completa", href: "/agenda" }}
    >
      <Suspense fallback={<div className="min-h-72" />}>
        <NextOccurrences />
      </Suspense>
    </ListSection>
  );
}

async function NextOccurrences() {
  const now = await getNow();
  const items = nextOccurrences(
    {
      weekly: weeklyServices,
      special: specialEvents,
      now,
      timeZone: church.timeZone,
    },
    SHOWN,
  );

  return (
    <Rail label="Próximos encontros">
      {items.map((item, position) => (
        <li key={item.id}>
          <OccurrenceCard item={item} now={now} highlight={position === 0} />
        </li>
      ))}
    </Rail>
  );
}

export function OccurrenceCard({
  item,
  now,
  highlight = false,
}: {
  item: Occurrence;
  now: Date;
  highlight?: boolean;
}) {
  const { day, date, time } = describeOccurrence(item, now, church.timeZone);
  const soft = highlight ? "text-silver-300" : "text-silver-600";

  return (
    <Card tone={highlight ? "navy" : "white"} className="h-full">
      <time dateTime={item.startsAt.toISOString()}>
        <span
          className={`block text-lg font-semibold ${highlight ? "text-white" : ""}`}
        >
          {day}
        </span>
        <span className={`block ${soft}`}>
          {isHappening(item, now) ? "Começou às" : date}
        </span>
        <span
          className={`mt-5 block font-display text-5xl leading-none ${
            highlight ? "text-gold-300" : "text-navy-900"
          }`}
        >
          {time}
        </span>
      </time>
      <h3 className={`mt-6 ${text.cardTitle} ${highlight ? "text-white" : ""}`}>
        {item.title}
      </h3>
      {item.location && (
        <p className={`mt-2 flex gap-2 ${soft}`}>
          <MapPin aria-hidden className="mt-1 size-5 shrink-0" />
          {item.location}
        </p>
      )}
      {item.livestream && (
        <div className="mt-auto flex pt-6">
          <Badge tone={highlight ? "navy" : "silver"}>
            <Radio aria-hidden className="size-4" />
            Com transmissão
          </Badge>
        </div>
      )}
    </Card>
  );
}
