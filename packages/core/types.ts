/** 0 = domingo … 6 = sábado, igual a Date.getDay(). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Encontro que se repete toda semana. */
export type WeeklyService = {
  id: string;
  title: string;
  description: string;
  weekday: Weekday;
  /** Horário local da igreja, "HH:MM". */
  time: string;
  durationMinutes: number;
  /** Transmitido ao vivo no YouTube. */
  livestream: boolean;
};

/** Evento com data marcada. */
export type SpecialEvent = {
  id: string;
  title: string;
  description: string;
  /** Data e hora locais da igreja, "AAAA-MM-DDTHH:MM", sem fuso. */
  startsAt: string;
  durationMinutes: number;
  livestream: boolean;
  /** Preencha só quando não for na sede. */
  location?: string;
};

/** Uma ocorrência concreta de um culto semanal ou evento. */
export type Occurrence = {
  id: string;
  title: string;
  description: string;
  startsAt: Date;
  endsAt: Date;
  livestream: boolean;
  special: boolean;
  location?: string;
};

type SlideBase = {
  /** Descreve a cena para quem não enxerga a tela. */
  alt: string;
  /** Ponto que nunca pode ser cortado, ex.: "50% 30%". Padrão: centro. */
  focal?: string;
  /**
   * Largura dividida pela altura, ex.: 3 / 4. Padrão: 9 / 16, o formato dos
   * Reels. No computador a moldura segue este valor, e nada é cortado.
   */
  ratio?: number;
  caption?: string;
};

export type HeroSlide =
  | (SlideBase & { kind: "image"; src: string })
  | (SlideBase & { kind: "video"; src: string; poster: string });

export type DailyWord = {
  reference: string;
  text: string;
};

export type LiveStatus =
  | { state: "offline" }
  | { state: "live"; title: string; url: string; videoId?: string };

export type NewsItem = {
  id: string;
  title: string;
  url: string;
  source: string;
  /** ISO 8601. */
  publishedAt: string;
  image?: string;
};
