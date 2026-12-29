import type { Stanza } from "@cepl/core/types";

/** Letra em estrofes. O tamanho e a cor vêm de quem usa. */
export function Lyrics({
  stanzas,
  onNavy = false,
}: {
  stanzas: Stanza[];
  onNavy?: boolean;
}) {
  return (
    <div className="space-y-[1.5em]">
      {stanzas.map(({ label, lines }, stanza) => (
        <div key={stanza}>
          {label && (
            <p
              className={`mb-1 text-[max(1rem,0.5em)] font-semibold ${onNavy ? "text-gold-300" : "text-gold-700"}`}
            >
              {label}
            </p>
          )}
          {lines.map((line, position) => (
            // O recuo mostra o que é continuação da mesma linha.
            <p key={position} className="pl-[1em] -indent-[1em]">
              {line}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
