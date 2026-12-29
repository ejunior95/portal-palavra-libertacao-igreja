import type {
  Occurrence,
  SpecialEvent,
  Weekday,
  WeeklyService,
} from "./types.ts";

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

type LocalParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
};

function localParts(date: Date, timeZone: string): LocalParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);

  return {
    year: read("year"),
    month: read("month"),
    day: read("day"),
    hour: read("hour"),
    minute: read("minute"),
  };
}

/** Converte data e hora locais da igreja no instante exato, em qualquer servidor. */
export function zonedTime(local: LocalParts, timeZone: string): Date {
  const wallClock = Date.UTC(
    local.year,
    local.month - 1,
    local.day,
    local.hour,
    local.minute,
  );
  const offsetAt = (instant: number) => {
    const seen = localParts(new Date(instant), timeZone);
    return (
      Date.UTC(seen.year, seen.month - 1, seen.day, seen.hour, seen.minute) -
      instant
    );
  };
  // A segunda passada acerta dias em que o fuso muda.
  const guess = wallClock - offsetAt(wallClock);
  return new Date(wallClock - offsetAt(guess));
}

/** Data local no formato "AAAA-MM-DD". */
export function dateKey(date: Date, timeZone: string): string {
  const { year, month, day } = localParts(date, timeZone);
  return [
    year,
    String(month).padStart(2, "0"),
    String(day).padStart(2, "0"),
  ].join("-");
}

/** Dias corridos entre duas datas "AAAA-MM-DD". */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY);
}

function parseTime(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  return { hour, minute };
}

export type AgendaInput = {
  weekly: WeeklyService[];
  special: SpecialEvent[];
  now: Date;
  timeZone: string;
};

/** Próximos encontros em ordem de data, incluindo o que está acontecendo agora. */
export function nextOccurrences(
  { weekly, special, now, timeZone }: AgendaInput,
  limit: number,
): Occurrence[] {
  const today = localParts(now, timeZone);
  const found: Occurrence[] = [];

  // Começa ontem para não perder uma vigília que atravessou a meia-noite.
  for (let offset = -1; offset <= 14; offset++) {
    const day = new Date(
      Date.UTC(today.year, today.month - 1, today.day + offset),
    );
    for (const service of weekly) {
      if (service.weekday !== (day.getUTCDay() as Weekday)) continue;
      const startsAt = zonedTime(
        {
          year: day.getUTCFullYear(),
          month: day.getUTCMonth() + 1,
          day: day.getUTCDate(),
          ...parseTime(service.time),
        },
        timeZone,
      );
      found.push({
        id: `${service.id}-${day.toISOString().slice(0, 10)}`,
        title: service.title,
        description: service.description,
        startsAt,
        endsAt: new Date(startsAt.getTime() + service.durationMinutes * MINUTE),
        livestream: service.livestream,
        special: false,
      });
    }
  }

  return [...found, ...upcomingSpecials({ special, now, timeZone })]
    .filter((item) => item.endsAt > now)
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime())
    .slice(0, limit);
}

/** Eventos com data marcada que ainda não terminaram. */
export function upcomingSpecials({
  special,
  now,
  timeZone,
}: Omit<AgendaInput, "weekly">): Occurrence[] {
  return special
    .map((event) => {
      const [date, time] = event.startsAt.split("T");
      const [year, month, day] = date.split("-").map(Number);
      const startsAt = zonedTime(
        { year, month, day, ...parseTime(time) },
        timeZone,
      );
      return {
        id: event.id,
        title: event.title,
        description: event.description,
        startsAt,
        endsAt: new Date(startsAt.getTime() + event.durationMinutes * MINUTE),
        livestream: event.livestream,
        special: true,
        location: event.location,
      };
    })
    .filter((item) => item.endsAt > now)
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());
}

export function isHappening(item: Occurrence, now: Date): boolean {
  return item.startsAt <= now && item.endsAt > now;
}

const WEEKDAYS = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
] as const;

export function weekdayName(weekday: Weekday): string {
  return WEEKDAYS[weekday];
}

/** "18:00" vira "18h"; "19:30" vira "19h30". */
export function formatTime(time: string): string {
  const { hour, minute } = parseTime(time);
  return minute ? `${hour}h${String(minute).padStart(2, "0")}` : `${hour}h`;
}

/** Horário no formato do schema.org: "Su 18:00-20:00". */
export function schemaHours(service: WeeklyService): string {
  const { hour, minute } = parseTime(service.time);
  const end = hour * 60 + minute + service.durationMinutes;
  const clock = (total: number) =>
    [Math.floor(total / 60) % 24, total % 60]
      .map((part) => String(part).padStart(2, "0"))
      .join(":");
  const day = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][service.weekday];
  return `${day} ${service.time}-${clock(end)}`;
}

export type OccurrenceLabel = {
  /** "Agora", "Hoje", "Amanhã" ou o dia da semana. */
  day: string;
  /** "3 de janeiro". */
  date: string;
  /** "18h". */
  time: string;
  /** Frase pronta: "Hoje, às 18h", "Domingo, às 18h", "3 de janeiro, às 18h". */
  sentence: string;
};

export function describeOccurrence(
  item: Occurrence,
  now: Date,
  timeZone: string,
): OccurrenceLabel {
  const parts = localParts(item.startsAt, timeZone);
  const key = dateKey(item.startsAt, timeZone);
  const distance = daysBetween(dateKey(now, timeZone), key);
  const weekday = weekdayName(new Date(key).getUTCDay() as Weekday);
  const time = formatTime(`${parts.hour}:${parts.minute}`);
  const date = new Intl.DateTimeFormat("pt-BR", {
    timeZone,
    day: "numeric",
    month: "long",
  }).format(item.startsAt);

  if (isHappening(item, now)) {
    return { day: "Agora", date, time, sentence: "Acontecendo agora" };
  }

  const near = distance === 0 ? "Hoje" : distance === 1 ? "Amanhã" : null;
  const day = near ?? weekday;
  // Depois de uma semana, "domingo" fica ambíguo; a data não.
  const when = distance < 7 ? day : date;
  return { day, date, time, sentence: `${when}, às ${time}` };
}
