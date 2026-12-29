"use client";

import { useRef } from "react";
import { useScene, type Scene } from "./use-scene";

/** Termina antes de o texto chegar ao meio da tela, onde a pessoa lê. */
const light: Scene = (text, gsap) => {
  gsap.fromTo(
    text,
    { "--lit": -15 },
    {
      "--lit": 100,
      ease: "none",
      scrollTrigger: {
        trigger: text,
        start: "top 90%",
        end: "bottom 75%",
        scrub: 0.6,
      },
    },
  );
};

/** Texto que acende na ordem da leitura, conforme a página rola. */
export function LitText({ children }: { children: string }) {
  const text = useRef<HTMLSpanElement>(null);
  useScene(text, light);
  return (
    <span ref={text} className="desktop:motion-safe:lit">
      {children}
    </span>
  );
}
