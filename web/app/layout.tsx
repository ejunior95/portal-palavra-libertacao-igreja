import type { Metadata, Viewport } from "next";
import { Figtree, Marcellus } from "next/font/google";
import { Suspense, type ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LiveBar } from "@/components/layout/LiveBar";
import { TabBar } from "@/components/layout/TabBar";
import { church } from "@cepl/core/content/church";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const marcellus = Marcellus({
  variable: "--font-marcellus",
  weight: "400",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `${church.acronym} | ${church.fullName}`,
    template: `%s | ${church.acronym}`,
  },
  description: church.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: church.fullName,
  },
  // Sem isto o Safari transforma horários e CEP em links de telefone.
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#041725",
  // Libera a área em volta do entalhe do iPhone; as margens usam safe-area.
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${marcellus.variable} ${figtree.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#conteudo"
          className="sr-only z-50 rounded-control bg-white px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Pular para o conteúdo
        </a>
        <Suspense>
          <LiveBar />
        </Suspense>
        <Header />
        {/* As páginas começam por baixo do cabeçalho transparente. */}
        <main id="conteudo" className="-mt-(--header-h) flex-1">
          {children}
        </main>
        <Footer />
        <TabBar />
      </body>
    </html>
  );
}
