import type { SpecialEvent, WeeklyService } from "../types.ts";

// EXEMPLO: confirme dias, horários e quais cultos são transmitidos.
export const weeklyServices: WeeklyService[] = [
  {
    id: "domingo-noite",
    title: "Culto da Família",
    description:
      "Louvor e ministração da Palavra de Deus para encerrar o domingo à noite, com foco na família.",
    weekday: 0,
    time: "18:00",
    durationMinutes: 120,
    livestream: true,
  },
  {
    id: "quarta",
    title: "Culto de Estudo e Oração",
    description:
      "Oração, estudo bíblico e busca pela presença de Deus no meio da semana.",
    weekday: 3,
    time: "19:30",
    durationMinutes: 120,
    livestream: false,
  },
  {
    id: "sexta",
    title: "Campanha",
    description: "Culto de oração e intercessão, buscando a presença de Deus e a libertação espiritual.",
    weekday: 5,
    time: "19:30",
    durationMinutes: 120,
    livestream: false,
  },
];

/** Congressos, batismos, vigílias… Eventos passados somem sozinhos do site. */
export const specialEvents: SpecialEvent[] = [];
