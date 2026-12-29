"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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
import { useScene } from "@/components/motion/use-scene";
import { useCarousel } from "@cepl/core/hooks/use-carousel";
import type { HeroSlide } from "@cepl/core/types";
import { heroCopy, heroSection } from "./layout";
import { heroScene } from "./scene";

const IMAGE_MS = 7_000;
/** Vídeo mais curto que isto avança ao terminar. */
const VIDEO_MAX_MS = 15_000;
const SWIPE_PX = 48;
/** Formato dos Reels. Vale para a mídia que não informa a proporção. */
const REELS_RATIO = 9 / 16;

/** Largura do painel deitado: 2:3 da altura, sem espremer o texto. */
const panel = "min(calc(var(--hero-h)*2/3),44cqw)";
/** No computador: a margem do site mais o texto. O resto da tela é o palco. */
const copyWidth =
  "calc(max(2rem, (100cqw - 80rem) / 2 + 2rem) + clamp(28rem, 38cqw, 40rem))";
const mediaSizes =
  "(width >= 64rem) and (orientation: landscape) 31vw, (orientation: landscape) 47vw, 120vw";

/** Imagem que representa o item: a foto, ou a capa do vídeo. */
const cover = (slide: HeroSlide) =>
  slide.kind === "video" ? slide.poster : slide.src;
const ratio = (slide: HeroSlide) => slide.ratio ?? REELS_RATIO;

export function HeroCarousel({
  slides,
  children,
}: {
  slides: HeroSlide[];
  children: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const count = slides.length;
  useScene(section, heroScene);

  const still = useSyncExternalStore(watchMotion, prefersStill, () => null);
  const visible = useSyncExternalStore(watchTab, isTabVisible, () => false);
  const onScreen = useOnScreen(section);
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);

  // Quem pede menos movimento ou economia de dados começa pausado.
  const wantsToPlay = choice ? choice === "play" : !still;
  const playing = wantsToPlay && still !== null && visible && onScreen;

  const durations = slides.map((slide) =>
    slide.kind === "video" ? VIDEO_MAX_MS : IMAGE_MS,
  );
  const { index, leaving, direction, ready, turns, next, previous, goTo } =
    useCarousel(durations, playing);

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
      <Backdrop slides={slides} index={index} />

      <div
        className="grid min-h-(--hero-h) grid-cols-1 landscape:grid-cols-[minmax(0,1fr)_var(--panel)] desktop:grid-cols-[var(--copy-w)_minmax(0,1fr)]"
        style={{ "--panel": panel, "--copy-w": copyWidth } as CSSProperties}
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
                      className={`h-1 overflow-hidden rounded-full transition-all duration-500 ${
                        position === index
                          ? `w-10 bg-gold-300 ${playing ? "desktop:bg-gold-300/35" : ""}`
                          : "w-5 bg-silver-300/60 group-hover:bg-white"
                      }`}
                    >
                      {position === index && playing && (
                        <span
                          className="hidden size-full origin-left animate-fill bg-gold-300 desktop:block"
                          style={{ animationDuration: `${durations[index]}ms` }}
                        />
                      )}
                    </span>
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

        {/* Fora do computador este contêiner não pode existir no grid: uma linha
            a mais dividiria a altura com o texto. */}
        <div
          data-stage
          className="contents desktop:relative desktop:block desktop:hero-stage"
          style={{ "--ratio": ratio(slides[index]) } as CSSProperties}
        >
          <div
            aria-roledescription="carrossel"
            aria-label="Fotos e vídeos da igreja"
            role="group"
            aria-live={playing ? "off" : "polite"}
            className="absolute inset-x-0 top-0 isolate h-4/5 overflow-hidden landscape:relative landscape:h-auto desktop:absolute desktop:inset-0 desktop:overflow-visible"
          >
            {slides.map((slide, position) => {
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
                  style={
                    {
                      "--turn": turns[position],
                      "--ratio": ratio(slide),
                    } as CSSProperties
                  }
                  className={`absolute inset-0 overflow-hidden desktop:visible desktop:hero-card desktop:animate-none desktop:rounded-card desktop:bg-navy-800 desktop:shadow-2xl desktop:shadow-navy-950/70 ${
                    active ? `z-20 ${reveal}` : onStage ? "z-10" : "invisible"
                  }`}
                >
                  <Image
                    src={cover(slide)}
                    alt={slide.alt}
                    fill
                    preload={position === 0}
                    sizes={mediaSizes}
                    draggable={false}
                    style={{ objectPosition: slide.focal }}
                    // O computador mostra as laterais desde o começo. O celular só
                    // baixa a imagem quando a vez dela está chegando.
                    className={`object-cover ${ready.has(position) ? "" : "hidden desktop:block"} ${
                      onStage ? "animate-slow-zoom" : ""
                    } ${playing ? "" : "[animation-play-state:paused]"}`}
                  />
                  {slide.kind === "video" && onStage && (
                    <SlideVideo
                      src={slide.src}
                      focal={slide.focal}
                      active={active}
                      running={active && playing}
                      loop={count === 1}
                      onEnded={next}
                      onBlocked={pause}
                    />
                  )}
                  <div className="absolute -inset-px hidden bg-navy-950 desktop:block desktop:hero-shade" />
                </div>
              );
            })}

            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-32 scrim-top landscape:h-48 desktop:hidden" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-3/4 scrim-bottom landscape:hidden" />
          </div>

          {count > 2 && (
            <SideButton
              side="left"
              label={`Anterior: ${slides[(index + count - 1) % count].alt}`}
              onClick={previous}
            />
          )}
          {count > 1 && (
            <SideButton
              side="right"
              label={`Próxima: ${slides[(index + 1) % count].alt}`}
              onClick={next}
            />
          )}
        </div>
      </div>
    </section>
  );
}

/** Luz e cores da mídia atual, desfocadas atrás de tudo. Só no computador. */
function Backdrop({ slides, index }: { slides: HeroSlide[]; index: number }) {
  return (
    // A luz se concentra atrás do palco e some antes do texto e do menu: com uma
    // foto toda branca, eles ficariam ilegíveis.
    <div
      aria-hidden
      className="absolute inset-0 -z-10 hidden mask-[radial-gradient(48%_62%_at_74%_56%,black_20%,transparent)] desktop:block"
    >
      {slides.map((slide, position) => (
        <Image
          key={slide.src}
          src={cover(slide)}
          alt=""
          fill
          // Vai ficar desfocada: a menor versão basta.
          sizes="64px"
          className={`scale-125 object-cover blur-3xl transition-opacity duration-1000 ${
            position === index ? "opacity-55" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Cobre a parte visível da lateral. Fica parado, em vez de girar com o cartão:
 * assim o foco do teclado não se perde a cada troca.
 */
function SideButton({
  side,
  label,
  onClick,
}: {
  side: "left" | "right";
  label: string;
  onClick: () => void;
}) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group absolute top-(--middle) z-30 hidden h-[calc(var(--card-h)*0.8)] w-[calc(var(--outer)-var(--front-w)/2)] -translate-y-1/2 cursor-pointer items-center focus-visible:-outline-offset-8 desktop:flex ${
        side === "left"
          ? "left-[calc(50%-var(--outer))] pl-[calc(var(--outer)*0.185-1.5rem)]"
          : "right-[calc(50%-var(--outer))] justify-end pr-[calc(var(--outer)*0.185-1.5rem)]"
      }`}
    >
      <span className="sr-only">{label}</span>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/70 bg-navy-950/40 text-white transition-colors group-hover:bg-white group-hover:text-navy-900">
        <Icon aria-hidden className="size-6" />
      </span>
    </button>
  );
}

function SlideVideo({
  src,
  focal,
  active,
  running,
  loop,
  onEnded,
  onBlocked,
}: {
  src: string;
  focal?: string;
  active: boolean;
  running: boolean;
  loop: boolean;
  onEnded: () => void;
  onBlocked: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  // No computador, quem sai da frente continua à vista na lateral. Ele volta para a
  // capa enquanto gira: trocar depois, com o cartão parado, daria um salto.
  const visibility = active ? "" : "desktop:opacity-0";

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
        started ? visibility : "opacity-0"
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
