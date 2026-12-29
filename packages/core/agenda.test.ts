import { describe, expect, it } from "vitest";
import {
  dateKey,
  describeOccurrence,
  formatTime,
  isHappening,
  nextOccurrences,
  schemaHours,
  zonedTime,
} from "./agenda.ts";
import type { SpecialEvent, WeeklyService } from "./types.ts";

const timeZone = "America/Sao_Paulo";

const weekly: WeeklyService[] = [
  {
    id: "domingo",
    title: "Culto da Noite",
    description: "",
    weekday: 0,
    time: "18:00",
    durationMinutes: 120,
    livestream: true,
  },
  {
    id: "quarta",
    title: "Oração",
    description: "",
    weekday: 3,
    time: "19:30",
    durationMinutes: 90,
    livestream: false,
  },
];

const next = (iso: string, limit = 3, special: SpecialEvent[] = []) =>
  nextOccurrences({ weekly, special, now: new Date(iso), timeZone }, limit);

describe("fuso da igreja", () => {
  it("converte horário local em instante exato", () => {
    const local = { year: 2027, month: 1, day: 3, hour: 18, minute: 0 };
    expect(zonedTime(local, timeZone).toISOString()).toBe(
      "2027-01-03T21:00:00.000Z",
    );
  });

  it("acerta dias de mudança de fuso", () => {
    const local = { year: 2027, month: 3, day: 14, hour: 18, minute: 0 };
    expect(zonedTime(local, "America/New_York").toISOString()).toBe(
      "2027-03-14T22:00:00.000Z",
    );
  });

  it("usa a data da igreja mesmo quando em UTC já é o dia seguinte", () => {
    expect(dateKey(new Date("2027-01-01T02:30:00Z"), timeZone)).toBe(
      "2026-12-31",
    );
  });
});

describe("próximos encontros", () => {
  it("vem em ordem de data e atravessa a virada do ano", () => {
    const found = next("2026-12-28T12:00:00-03:00");
    expect(found.map((item) => item.startsAt.toISOString())).toEqual([
      "2026-12-30T22:30:00.000Z",
      "2027-01-03T21:00:00.000Z",
      "2027-01-06T22:30:00.000Z",
    ]);
  });

  it("mantém o culto na lista até ele terminar", () => {
    const during = new Date("2027-01-03T19:59:00-03:00");
    const [current] = next(during.toISOString());
    expect(current.title).toBe("Culto da Noite");
    expect(isHappening(current, during)).toBe(true);

    const [after] = next("2027-01-03T20:00:00-03:00");
    expect(after.title).toBe("Oração");
  });

  it("mostra evento que começou ontem e passou da meia-noite", () => {
    const vigil: SpecialEvent = {
      id: "vigilia",
      title: "Vigília",
      description: "",
      startsAt: "2027-01-08T22:00",
      durationMinutes: 420,
      livestream: false,
    };
    const [first] = next("2027-01-09T02:00:00-03:00", 1, [vigil]);
    expect(first).toMatchObject({ title: "Vigília", special: true });
    expect(next("2027-01-09T05:00:00-03:00", 1, [vigil])[0].title).not.toBe(
      "Vigília",
    );
  });
});

describe("rótulos", () => {
  const label = (iso: string) => {
    const now = new Date(iso);
    return describeOccurrence(next(iso, 1)[0], now, timeZone).sentence;
  };

  it("fala como as pessoas falam", () => {
    expect(label("2027-01-03T09:00:00-03:00")).toBe("Hoje, às 18h");
    expect(label("2027-01-02T23:50:00-03:00")).toBe("Amanhã, às 18h");
    expect(label("2027-01-04T09:00:00-03:00")).toBe("Quarta-feira, às 19h30");
    expect(label("2027-01-03T18:30:00-03:00")).toBe("Acontecendo agora");
  });

  it("usa a data quando falta uma semana ou mais", () => {
    const now = new Date("2027-01-03T21:00:00-03:00");
    const [, sunday] = next(now.toISOString(), 2);
    expect(describeOccurrence(sunday, now, timeZone).sentence).toBe(
      "10 de janeiro, às 18h",
    );
  });

  it("descreve o horário para o Google", () => {
    expect(weekly.map(schemaHours)).toEqual([
      "Su 18:00-20:00",
      "We 19:30-21:00",
    ]);
  });

  it("formata horário no padrão brasileiro", () => {
    expect(formatTime("18:00")).toBe("18h");
    expect(formatTime("9:05")).toBe("9h05");
  });
});
