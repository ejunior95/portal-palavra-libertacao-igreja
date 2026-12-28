"use client";

import { useState } from "react";
import { DoveMark } from "@/components/brand/Logo";
import { church, fullAddress } from "@/core/content/church";
import { mapEmbedUrl } from "@/core/links";
import { Button } from "./Button";

/** O Google Maps pesa mais que o resto do site: só carrega se a pessoa pedir. */
export function MapPreview() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative isolate aspect-4/3 overflow-hidden rounded-card bg-silver-100 md:aspect-16/9">
      {open ? (
        <iframe
          src={mapEmbedUrl(fullAddress)}
          title={`Mapa com a localização da ${church.fullName}`}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="size-full"
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-6">
          <Streets />
          <span className="flex size-20 items-center justify-center rounded-full bg-navy-900 text-white ring-8 ring-white/70">
            <DoveMark className="w-11" />
          </span>
          <Button tone="outline" onClick={() => setOpen(true)}>
            Abrir o mapa
          </Button>
        </div>
      )}
    </div>
  );
}

/** Ruas desenhadas, só para dar contexto antes de o mapa real carregar. */
function Streets() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 -z-10 size-full"
    >
      <g fill="none" stroke="var(--color-white)" strokeLinecap="round">
        <g strokeWidth="10">
          <path d="M-20 90 820 10M-20 190 820 110M-20 390 820 310M-20 480 820 400" />
          <path d="M90-20 170 470M230-20 310 470M530-20 610 470M680-20 760 470" />
        </g>
        <path strokeWidth="24" d="M-20 290 820 210M380-20 460 470" />
        <path strokeWidth="16" d="M-20 20C200 120 300 330 820 460" />
      </g>
    </svg>
  );
}
