import type { NextConfig } from "next";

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
    return [{ source: "/cultos", destination: "/agenda", permanent: true }];
  },
};

export default nextConfig;
