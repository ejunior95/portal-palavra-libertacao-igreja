import { bibleCredit } from "@cepl/core/content/bible-credit";

/** Crédito que a licença da tradução exige em toda tela com texto bíblico. */
export function BibleCredit({ onNavy = false }: { onNavy?: boolean }) {
  const link = `underline underline-offset-2 ${onNavy ? "hover:text-white" : "hover:text-navy-900"}`;
  return (
    <p
      className={`max-w-xl text-sm ${onNavy ? "text-silver-300" : "text-silver-600"}`}
    >
      Texto da{" "}
      <a href={bibleCredit.url} className={link}>
        {bibleCredit.name}
      </a>
      , de {bibleCredit.authors}, sob licença{" "}
      <a href={bibleCredit.licenseUrl} className={link}>
        {bibleCredit.license}
      </a>
      . {bibleCredit.changes}
    </p>
  );
}
