"use client";

import { AArrowDown, AArrowUp, MicVocal, X } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
} from "react";
import type { Stanza } from "@cepl/core/types";
import type { ButtonTone } from "@cepl/core/variants";
import { Button } from "@/components/ui/Button";
import { Lyrics } from "./Lyrics";

/** Vezes o tamanho normal da letra, que já acompanha a largura da tela. */
const ZOOMS = [0.75, 1, 1.25, 1.5, 1.8];
const NORMAL = 1;

/** Letra grande em tela cheia, para cantar no altar com o próprio celular. */
export function SingMode({
  title,
  stanzas,
  tone,
}: {
  title: string;
  stanzas: Stanza[];
  tone?: ButtonTone;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lyrics = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(NORMAL);
  useScreenOn(open);

  // O Next guarda a página anterior montada. Aberta, esta janela continuaria
  // bloqueando a página nova.
  useLayoutEffect(() => {
    const element = dialog.current;
    return () => element?.close();
  }, []);

  function sing() {
    dialog.current?.showModal();
    setOpen(true);
    // Sem isto, o foco iria para um botão, e as setas do teclado não rolariam.
    lyrics.current?.focus();
    lyrics.current?.scrollTo(0, 0);
  }

  return (
    <>
      <Button tone={tone} onClick={sing}>
        <MicVocal aria-hidden className="size-5" />
        Cantar
      </Button>
      <dialog
        ref={dialog}
        aria-label={title}
        data-surface="navy"
        onClose={() => setOpen(false)}
        className="h-dvh max-h-none w-full max-w-none flex-col bg-navy-950 text-white open:flex"
      >
        <div className="flex items-center gap-1 border-b border-navy-800 pt-[env(safe-area-inset-top)] pr-[max(0.5rem,env(safe-area-inset-right))] pl-[max(1.25rem,env(safe-area-inset-left))]">
          <p className="mr-auto truncate py-2 font-display text-xl">{title}</p>
          <IconButton
            aria-label="Diminuir a letra"
            disabled={zoom === 0}
            onClick={() => setZoom(zoom - 1)}
          >
            <AArrowDown aria-hidden className="size-7" />
          </IconButton>
          <IconButton
            aria-label="Aumentar a letra"
            disabled={zoom === ZOOMS.length - 1}
            onClick={() => setZoom(zoom + 1)}
          >
            <AArrowUp aria-hidden className="size-7" />
          </IconButton>
          <IconButton
            aria-label="Fechar"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden className="size-7" />
          </IconButton>
        </div>
        <div
          ref={lyrics}
          tabIndex={0}
          // A sobra embaixo deixa a última estrofe subir até a altura dos olhos.
          className="flex-1 overflow-y-auto overscroll-contain pt-8 pr-[max(1.25rem,env(safe-area-inset-right))] pb-[50dvh] pl-[max(1.25rem,env(safe-area-inset-left))] focus-visible:-outline-offset-4"
        >
          <div
            className="mx-auto max-w-5xl leading-snug font-medium"
            style={{
              fontSize: `calc(${ZOOMS[zoom]} * clamp(1.625rem, 4vw, 3.25rem))`,
            }}
          >
            <Lyrics stanzas={stanzas} onNavy />
          </div>
        </div>
      </dialog>
    </>
  );
}

function IconButton(props: ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-control hover:bg-navy-800 focus-visible:-outline-offset-4 disabled:cursor-default disabled:text-silver-600 disabled:hover:bg-transparent"
    />
  );
}

/** Não deixa a tela apagar no meio da canção, nos aparelhos que permitem. */
function useScreenOn(active: boolean) {
  useEffect(() => {
    if (!active || !navigator.wakeLock) return;
    let lock: WakeLockSentinel | undefined;
    let ended = false;

    async function hold() {
      if (document.visibilityState !== "visible") return;
      try {
        const granted = await navigator.wakeLock.request("screen");
        if (ended) await granted.release();
        else lock = granted;
      } catch {
        // Com pouca bateria o aparelho recusa. A letra continua funcionando.
      }
    }

    hold();
    // O aparelho solta a tela quando a pessoa troca de aplicativo.
    document.addEventListener("visibilitychange", hold);
    return () => {
      ended = true;
      document.removeEventListener("visibilitychange", hold);
      lock?.release();
    };
  }, [active]);
}
