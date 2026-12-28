"use client";

import { Check, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./Button";

/** Abre o compartilhamento do aparelho; onde ele não existe, copia o texto. */
export function ShareButton({ text, path }: { text: string; path: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 3_000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function share() {
    const url = new URL(path, window.location.origin).href;
    try {
      if (navigator.share) {
        await navigator.share({ text, url });
      } else {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        setCopied(true);
      }
    } catch {
      // A pessoa fechou a janela de compartilhar: não há o que avisar.
    }
  }

  const Icon = copied ? Check : Share2;
  return (
    <Button onClick={share}>
      <Icon aria-hidden className="size-5" />
      <span aria-live="polite">
        {copied ? "Texto copiado" : "Compartilhar"}
      </span>
    </Button>
  );
}
