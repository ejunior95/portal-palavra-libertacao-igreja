"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

const slides = [
  {
    title: "Palavra de Libertação",
    subtitle: "Bem-vindo à família de Deus",
    description:
      "Um lugar de fé, adoração e comunhão onde o Espírito Santo transforma vidas.",
    gradient: "from-[#2e1f12] via-[#6e5126] to-[#1f1b12]",
  },
  {
    title: "Adoração e Comunhão",
    subtitle: "Somos uma família em Cristo",
    description:
      "Cultos acolhedores, oração e mensagem de esperança para toda a família.",
    gradient: "from-[#1f2937] via-[#4b5563] to-[#111827]",
  },
  {
    title: "Louvor e Vida",
    subtitle: "Transformação pela Palavra",
    description:
      "Vivemos a fé com alegria, amor e compromisso de levar a verdade de Deus.",
    gradient: "from-[#4b2e13] via-[#8d6337] to-[#171212]",
  },
  {
    title: "Junte-se a nós",
    subtitle: "Venha nos visitar",
    description:
      "Estamos de portas abertas para receber você com muita fé e esperança.",
    gradient: "from-[#2a3a1f] via-[#5f7a42] to-[#131a12]",
  },
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 7000);

    return () => window.clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  return (
    <section className="relative min-h-[calc(100vh-64px)] w-full overflow-hidden bg-black text-white">
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className={`absolute inset-0 bg-center bg-no-repeat bg-linear-to-br ${slide.gradient}`}
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
              <div className="pointer-events-none text-7xl font-bold uppercase tracking-[0.35em] text-white/10 sm:text-8xl">
                FOTO {index + 1}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 top-1/2 z-20 mx-auto max-w-3xl px-4 text-center -translate-y-1/2 sm:px-6">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-gold-dark/90">
          Bem-vindo
        </p>
        <h1 className="text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
          {siteConfig.name}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          {siteConfig.tagline}. Venha fazer parte da nossa família e experimentar a transformação que só a Palavra de Deus pode trazer.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/sobre">Venha nos visitar</Button>
          <Button href="/cultos" variant="secondary">
            Saiba Mais
          </Button>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-8 z-20 flex justify-center gap-3 px-4">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Ir para ${slide.title}`}
            className={`h-3 w-3 rounded-full transition-all duration-300 ${
              index === activeSlide
                ? "bg-white"
                : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      <div className="pointer-events-auto absolute left-4 bottom-8 z-20 hidden -translate-y-1/2 items-center sm:flex">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Slide anterior"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition hover:bg-white hover:text-black"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      <div className="pointer-events-auto absolute right-4 bottom-8 z-20 hidden -translate-y-1/2 items-center sm:flex">
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Próximo slide"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition hover:bg-white hover:text-black"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <aside className="pointer-events-none fixed right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 sm:flex">
        <div className="pointer-events-auto flex flex-col items-center gap-3 rounded-full bg-black/50 p-3 shadow-[0_18px_60px_rgba(0,0,0,0.25)] backdrop-blur-md">
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-gold hover:text-black"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>

          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-gold hover:text-black"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>

          <a
            href={siteConfig.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-gold hover:text-black"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.672.149-.198.297-.767.967-.94 1.165-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.173.198-.297.298-.495.099-.198.05-.372-.025-.52-.075-.149-.672-1.611-.92-2.217-.242-.581-.487-.502-.672-.512l-.573-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.26.489 1.69.626.71.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.273-.198-.57-.347z" />
              <path d="M12.004 2.003C6.479 2.003 2 6.48 2 12.004c0 2.12.585 4.09 1.592 5.78L2 22l4.404-1.555A9.94 9.94 0 0 0 12.004 22c5.524 0 10.002-4.478 10.002-9.996C22.006 6.48 17.528 2.003 12.004 2.003zM12.004 20.051c-1.726 0-3.375-.523-4.77-1.503l-.341-.204-2.613.924.877-2.547-.222-.36A7.979 7.979 0 0 1 4.004 12.003c0-4.418 3.588-8.003 8-8.003 4.417 0 8.003 3.585 8.003 8.003 0 4.418-3.586 8.048-8.003 8.048z" />
            </svg>
          </a>
        </div>
      </aside>
    </section>
  );
}
