import { LiveDot } from "@/components/ui/LiveDot";
import { SmartLink } from "@/components/ui/SmartLink";
import { getLiveStatus } from "@/lib/live";

/** Faixa no topo de todas as páginas enquanto um culto é transmitido. */
export async function LiveBar() {
  const live = await getLiveStatus();
  if (live.state === "offline") return null;

  return (
    <aside data-live-bar data-surface="navy" aria-label="Transmissão ao vivo">
      <SmartLink
        href={live.url}
        className="group flex h-(--live-h) items-center justify-center gap-3 bg-live px-5 text-white focus-visible:-outline-offset-4"
      >
        <LiveDot className="mr-1" />
        {/* No celular, em duas linhas para caber o nome do culto. */}
        <span className="min-w-0 leading-tight max-sm:flex-1">
          <strong className="font-semibold max-sm:block">Ao vivo agora</strong>
          <span className="max-sm:hidden">: </span>
          <span className="max-sm:block max-sm:truncate">{live.title}</span>
        </span>
        <span className="shrink-0 rounded-full bg-white px-4 py-1 font-semibold text-live-dark group-hover:bg-silver-100">
          Assistir
        </span>
      </SmartLink>
    </aside>
  );
}
