export const PRAYER_MAX_LENGTH = 1000;
const PRAYER_MIN_LENGTH = 5;

export type PrayerInput = {
  name: string;
  contact: string;
  request: string;
  confidential: boolean;
};

/** Mensagem de erro para mostrar no campo, ou null quando está tudo certo. */
export function prayerError(request: string): string | null {
  const length = request.trim().length;
  if (length < PRAYER_MIN_LENGTH) {
    return "Escreva seu pedido para que possamos orar por você.";
  }
  if (length > PRAYER_MAX_LENGTH) {
    return `O pedido passou de ${PRAYER_MAX_LENGTH} caracteres. Resuma um pouco.`;
  }
  return null;
}

export const prayerSubject = "Pedido de oração pelo site";

export function prayerMessage(input: PrayerInput): string {
  return [
    prayerSubject,
    input.confidential && "Sigiloso: somente para a liderança pastoral.",
    "",
    input.request.trim(),
    "",
    `Nome: ${input.name.trim() || "prefiro não me identificar"}`,
    input.contact.trim() && `Contato: ${input.contact.trim()}`,
  ]
    .filter((line) => line !== false && line !== undefined)
    .join("\n")
    .trim();
}
