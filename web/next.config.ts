import type { NextConfig } from "next";
import { backUrl } from "./lib/back";

const nextConfig: NextConfig = {
  // Páginas estáticas, com só o que depende da data calculado na visita.
  cacheComponents: true,

  // O selo do Next cobre a aba Início no celular. Erros continuam aparecendo.
  devIndicators: false,

  images: {
    // Fotos das notícias do Guiame.
    remotePatterns: [new URL("https://media.guiame.com.br/archives/**")],
  },

  async redirects() {
    return [
      { source: "/cultos", destination: "/agenda", permanent: true },
      {
        source: "/biblia/:livro",
        destination: "/biblia/:livro/1",
        permanent: false,
      },
    ];
  },

  // O back atende no mesmo endereço do site, sem precisar liberar outra origem.
  async rewrites() {
    if (!backUrl) return [];
    return [{ source: "/api/:path*", destination: `${backUrl}/:path*` }];
  },
};

export default nextConfig;
