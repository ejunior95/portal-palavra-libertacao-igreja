/**
 * Aparência dos componentes, em classes do Tailwind.
 *
 * Estas classes também vão valer no app, então usam só o que existe no React
 * Native: flex, espaço, cor, borda, raio e tipografia. Tudo que é exclusivo da
 * web (grid, hover:, backdrop-blur, transições) fica no componente do site.
 *
 * `box` vai no contêiner e `label` no texto: no React Native, a cor e a fonte
 * não passam do contêiner para o texto.
 */
export const button = {
  box: "flex flex-row items-center justify-center gap-2 rounded-control",
  label: "text-center font-semibold",
  tones: {
    gold: { box: "bg-gold-300", label: "text-navy-950" },
    navy: { box: "bg-navy-900", label: "text-white" },
    outline: {
      box: "border border-silver-500 bg-white",
      label: "text-navy-900",
    },
    outlineOnNavy: {
      box: "border border-silver-300 bg-navy-950/40",
      label: "text-white",
    },
    live: { box: "bg-live", label: "text-white" },
  },
  sizes: {
    md: { box: "min-h-12 px-5 py-2", label: "text-base" },
    lg: { box: "min-h-14 px-6 py-3", label: "text-lg" },
  },
} as const;

export type ButtonTone = keyof typeof button.tones;
export type ButtonSize = keyof typeof button.sizes;

export const card = {
  box: "flex flex-col rounded-card p-5",
  tones: {
    white: "border border-silver-200 bg-white",
    navy: "bg-navy-900",
  },
} as const;

export type CardTone = keyof typeof card.tones;

export const badge = {
  box: "flex flex-row items-center gap-1.5 self-start rounded-full px-3 py-1",
  label: "text-sm font-semibold",
  tones: {
    silver: { box: "bg-silver-100", label: "text-navy-900" },
    navy: { box: "bg-navy-700", label: "text-white" },
  },
} as const;

export type BadgeTone = keyof typeof badge.tones;

/** Papéis de texto. A cor vem de quem usa, conforme o fundo. */
export const text = {
  pageTitle: "font-display text-4xl leading-tight md:text-6xl",
  sectionTitle: "font-display text-3xl leading-tight md:text-5xl",
  cardTitle: "text-lg font-semibold leading-snug",
  lead: "text-lg leading-relaxed",
} as const;

/** Passagens longas usam letra menor para caber na tela sem perder presença. */
export function verseSize(length: number): string {
  if (length <= 90) return "text-4xl leading-tight md:text-6xl";
  if (length <= 170) return "text-3xl leading-snug md:text-5xl";
  return "text-2xl leading-snug md:text-4xl";
}
