import type { ReactNode } from "react";
import { dove } from "@cepl/core/brand";
import { heroCopy, heroSection } from "./layout";

/** Abertura sem fotos nem vídeos: a pomba do logo com a luz vindo do alto. */
export function HeroArt({ children }: { children: ReactNode }) {
  return (
    <section
      data-surface="navy"
      aria-label="Boas-vindas"
      className={heroSection}
    >
      <div className="grid min-h-(--hero-h) grid-cols-1 landscape:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className={heroCopy}>{children}</div>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 [--light:62%] landscape:[--light:76%]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(75%_60%_at_60%_32%,var(--color-navy-700),transparent)] landscape:bg-[radial-gradient(46%_80%_at_70%_45%,var(--color-navy-700),transparent)]" />
          <div className="absolute inset-0 bg-[repeating-conic-gradient(from_8deg_at_var(--light)_-8%,var(--color-gold-300)_0deg_2.5deg,transparent_2.5deg_9deg)] mask-[radial-gradient(90%_80%_at_var(--light)_0%,black,transparent)] opacity-[0.09] landscape:mask-[radial-gradient(50%_90%_at_var(--light)_0%,black,transparent)]" />
          <svg
            viewBox={dove.viewBox}
            className="absolute top-[15%] left-1/2 w-[min(74cqw,44svh)] -translate-x-1/2 landscape:top-1/2 landscape:left-[70%] landscape:w-[min(40cqw,72svh)] landscape:-translate-y-1/2"
          >
            <defs>
              <linearGradient id="prata" x1="0.8" y1="0" x2="0.2" y2="1">
                <stop offset="0" stopColor="var(--color-white)" />
                <stop offset="1" stopColor="var(--color-silver-300)" />
              </linearGradient>
            </defs>
            {dove.paths.map((path) => (
              <path key={path} d={path} fill="url(#prata)" />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
