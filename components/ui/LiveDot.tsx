/** Ponto pulsando na cor do texto. Só aparece durante uma transmissão. */
export function LiveDot({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`hidden size-2.5 shrink-0 rounded-full bg-current on-air:block ${className}`}
    >
      <span className="block size-full animate-live-pulse rounded-full bg-current" />
    </span>
  );
}
