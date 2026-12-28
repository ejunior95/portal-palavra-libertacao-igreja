import { Radio } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { OccurrenceCard } from "@/components/sections/UpcomingAgenda";
import { VisitSection } from "@/components/sections/Visit";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { formatTime, upcomingSpecials, weekdayName } from "@cepl/core/agenda";
import { specialEvents, weeklyServices } from "@cepl/core/content/agenda";
import { church } from "@cepl/core/content/church";
import type { Weekday } from "@cepl/core/types";
import { text } from "@cepl/core/variants";
import { getNow } from "@/lib/now";

export const metadata: Metadata = {
  title: "Agenda",
  description: `Dias e horários dos cultos e eventos da ${church.fullName}.`,
};

const weekdays = ([0, 1, 2, 3, 4, 5, 6] as Weekday[]).filter((weekday) =>
  weeklyServices.some((service) => service.weekday === weekday),
);

export default function AgendaPage() {
  return (
    <>
      <PageHeader title="Nossa agenda">
        Cultos de toda semana e eventos especiais.
      </PageHeader>

      <Suspense>
        <SpecialEvents />
      </Suspense>

      <Section>
        <h2 className={text.sectionTitle}>Toda semana</h2>
        <div className="mt-8 divide-y divide-silver-200 border-y border-silver-200">
          {weekdays.map((weekday) => (
            <div
              key={weekday}
              className="grid gap-5 py-8 md:grid-cols-[16rem_1fr] md:gap-10"
            >
              <h3 className="font-display text-2xl md:text-3xl">
                {weekdayName(weekday)}
              </h3>
              <ul className="space-y-8">
                {weeklyServices
                  .filter((service) => service.weekday === weekday)
                  .map((service) => (
                    <li key={service.id} className="flex gap-5">
                      <p className="w-20 shrink-0 font-display text-2xl leading-tight text-blue-600">
                        {formatTime(service.time)}
                      </p>
                      <div>
                        <h4 className={text.cardTitle}>{service.title}</h4>
                        <p className="mt-1 max-w-xl text-silver-600">
                          {service.description}
                        </p>
                        {service.livestream && (
                          <div className="mt-3 flex">
                            <Badge>
                              <Radio aria-hidden className="size-4" />
                              Com transmissão
                            </Badge>
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <VisitSection title="Como chegar" />
    </>
  );
}

/** Só aparece quando há evento marcado. */
async function SpecialEvents() {
  const now = await getNow();
  const items = upcomingSpecials({
    special: specialEvents,
    now,
    timeZone: church.timeZone,
  });
  if (items.length === 0) return null;

  return (
    <Section tone="silver">
      <h2 className={text.sectionTitle}>Próximos eventos</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <OccurrenceCard item={item} now={now} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
