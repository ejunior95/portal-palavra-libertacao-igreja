"use client";

import { ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { useCarousel } from "@cepl/core/hooks/use-carousel";
import type { HeroSlide } from "@cepl/core/types";
import { heroCopy, heroSection } from "./layout";

const IMAGE_MS = 7_000;
/** Vídeo mais curto que isto avança ao terminar. */
const VIDEO_MAX_MS = 15_000;
const SWIPE_PX = 48;

/** Largura do painel deitado: 2:3 da altura, sem espremer o texto. */
const panel = "min(calc(var(--hero-h)*2/3),44cqw)";
const mediaSizes = "(orientation: landscape) 47vw, 120vw";

export function HeroCarousel({
  slides,
  children,
}: {
  slides: HeroSlide[];
  children: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const count = slides.length;

  const still = useSyncExternalStore(watchMotion, prefersStill, () => null);
  const visible = useSyncExternalStore(watchTab, isTabVisible, () => false);
  const onScreen = useOnScreen(section);
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);

  // Quem pede menos movimento ou economia de dados começa pausado.
  const wantsToPlay = choice ? choice === "play" : !still;
  const playing = wantsToPlay && still !== null && visible && onScreen;

  const { index, leaving, direction, ready, next, previous, goTo } =
    useCarousel(
      slides.map((slide) => (slide.kind === "video" ? VIDEO_MAX_MS : IMAGE_MS)),
      playing,
    );
  const upcoming = (index + 1) % count;

  // O iPhone recusa vídeo automático no modo de pouca energia: fica a capa,
  // e o botão de reproduzir funciona porque aí há um toque.
  const pause = useCallback(() => setChoice("pause"), []);

  const swipe = useSwipe(next, previous);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") next();
    if (event.key === "ArrowLeft") previous();
  };

  return (
    <section
      ref={section}
      data-surface="navy"
      aria-label="Boas-vindas"
      className={`${heroSection} touch-pan-y`}
      onKeyDown={onKeyDown}
      {...swipe}
    >
      <div
        className={`grid min-h-(--hero-h) grid-cols-1 ${
          count > 1
            ? "landscape:grid-cols-[minmax(0,1fr)_var(--panel)] landscape:@5xl:grid-cols-[minmax(0,1fr)_var(--panel)_clamp(7.5rem,14cqw,16.25rem)]"
            : "landscape:grid-cols-[minmax(0,1fr)_var(--panel)]"
        }`}
        style={{ "--panel": panel } as CSSProperties}
      >
        <div className={heroCopy}>
          {children}
          {(count > 1 || slides[0].kind === "video") && (
            <div className="mt-4 flex items-center gap-2 landscape:mt-8 short:mt-1">
              <button
                type="button"
                onClick={() => setChoice(wantsToPlay ? "pause" : "play")}
                className="-ml-3 flex size-12 cursor-pointer items-center justify-center rounded-full text-white hover:text-gold-300"
              >
                {wantsToPlay ? (
                  <Pause aria-hidden className="size-5 fill-current" />
                ) : (
                  <Play aria-hidden className="size-5 fill-current" />
                )}
                <span className="sr-only">
                  {wantsToPlay ? "Pausar" : "Reproduzir"} fotos e vídeos
                </span>
              </button>
              {count > 1 &&
                slides.map((slide, position) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => goTo(position)}
                    aria-label={`Ver ${position + 1} de ${count}: ${slide.alt}`}
                    aria-current={position === index}
                    className="group flex h-12 cursor-pointer items-center px-1"
                  >
                    <span
                      className={`h-1 rounded-full transition-all duration-500 ${
                        position === index
                          ? "w-10 bg-gold-300"
                          : "w-5 bg-silver-300/60 group-hover:bg-white"
                      }`}
                    />
                  </button>
                ))}
              {slides[index].caption && (
                <p className="ml-2 min-w-0 truncate text-base text-silver-300">
                  {slides[index].caption}
                </p>
              )}
            </div>
          )}
        </div>

        <div
          aria-roledescription="carrossel"
          aria-label="Fotos e vídeos da igreja"
          role="group"
          aria-live={playing ? "off" : "polite"}
          className="absolute inset-x-0 top-0 isolate h-4/5 overflow-hidden landscape:relative landscape:h-auto"
        >
          {slides.map((slide, position) => {
            if (!ready.has(position)) return null;
            const active = position === index;
            const onStage = active || position === leaving;
            const reveal =
              active && leaving !== null
                ? direction === "forward"
                  ? "animate-reveal-forward"
                  : "animate-reveal-back"
                : "";
            return (
              <div
                key={slide.src}
                aria-hidden={!active}
                className={`absolute inset-0 overflow-hidden ${
                  active ? `z-20 ${reveal}` : onStage ? "z-10" : "invisible"
                }`}
              >
                <Image
                  src={slide.kind === "video" ? slide.poster : slide.src}
                  alt={slide.alt}
                  fill
                  preload={position === 0}
                  sizes={mediaSizes}
                  draggable={false}
                  style={{ objectPosition: slide.focal }}
                  className={`object-cover ${onStage ? "animate-slow-zoom" : ""} ${
                    playing ? "" : "[animation-play-state:paused]"
                  }`}
                />
                {slide.kind === "video" && onStage && (
                  <SlideVideo
                    src={slide.src}
                    focal={slide.focal}
                    running={active && playing}
                    loop={count === 1}
                    onEnded={next}
                    onBlocked={pause}
                  />
                )}
              </div>
            );
          })}

          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-32 scrim-top landscape:h-48" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-3/4 scrim-bottom landscape:hidden" />
        </div>

        {count > 1 && (
          <button
            type="button"
            onClick={next}
            className="group relative hidden cursor-pointer overflow-hidden focus-visible:-outline-offset-8 landscape:@5xl:block"
          >
            <span className="sr-only">Próxima: {slides[upcoming].alt}</span>
            {slides.map(
              (slide, position) =>
                ready.has(position) && (
                  <Image
                    key={slide.src}
                    src={slide.kind === "video" ? slide.poster : slide.src}
                    alt=""
                    fill
                    sizes={mediaSizes}
                    draggable={false}
                    style={{ objectPosition: slide.focal }}
                    className={`object-cover transition-opacity duration-700 ${
                      position === upcoming ? "" : "opacity-0"
                    }`}
                  />
                ),
            )}
            <span className="absolute inset-0 bg-navy-950/65 transition-colors duration-300 group-hover:bg-navy-950/40" />
            <span className="absolute bottom-10 left-1/2 flex size-14 -translate-x-1/2 items-center justify-center rounded-full border border-white/70 text-white transition-colors group-hover:bg-white group-hover:text-navy-900">
              <ChevronRight aria-hidden className="size-6" />
            </span>
          </button>
        )}
      </div>
    </section>
  );
}

function SlideVideo({
  src,
  focal,
  running,
  loop,
  onEnded,
  onBlocked,
}: {
  src: string;
  focal?: string;
  running: boolean;
  loop: boolean;
  onEnded: () => void;
  onBlocked: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  // O Next guarda a página anterior montada e escondida. Sem pausar aqui, o
  // vídeo continuaria tocando depois de trocar de tela.
  useLayoutEffect(() => {
    const video = ref.current;
    if (!video || !running) return;
    video.play().catch((error: DOMException) => {
      if (error.name === "NotAllowedError") onBlocked();
    });
    return () => video.pause();
  }, [running, onBlocked]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      playsInline
      loop={loop}
      preload="none"
      aria-hidden
      onPlaying={() => setStarted(true)}
      onEnded={onEnded}
      style={{ objectPosition: focal }}
      className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${
        started ? "" : "opacity-0"
      }`}
    />
  );
}

const reducedMotion = "(prefers-reduced-motion: reduce)";

function watchMotion(notify: () => void) {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function prefersStill() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  return (
    window.matchMedia(reducedMotion).matches || connection?.saveData === true
  );
}

function watchTab(notify: () => void) {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
}

const isTabVisible = () => !document.hidden;

function useOnScreen(ref: RefObject<HTMLElement | null>) {
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return onScreen;
}

/** Deslizar com o dedo. A rolagem vertical continua sendo do navegador. */
function useSwipe(onLeft: () => void, onRight: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onPointerDown(event: PointerEvent) {
      start.current =
        event.pointerType === "mouse"
          ? null
          : { x: event.clientX, y: event.clientY };
    },
    onPointerUp(event: PointerEvent) {
      if (!start.current) return;
      const x = event.clientX - start.current.x;
      const y = event.clientY - start.current.y;
      start.current = null;
      if (Math.abs(x) < SWIPE_PX || Math.abs(x) < Math.abs(y)) return;
      if (x < 0) onLeft();
      else onRight();
    },
    onPointerCancel() {
      start.current = null;
    },
  };
}
