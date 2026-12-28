import type { MetadataRoute } from "next";
import { church } from "@cepl/core/content/church";

/** Permite adicionar o site à tela inicial do celular, com cara de app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: church.fullName,
    short_name: church.acronym,
    description: church.description,
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#041725",
    theme_color: "#041725",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
