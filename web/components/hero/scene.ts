import type { Scene } from "@/components/motion/use-scene";

/** O trio acompanha o mouse e, ao rolar a página, se fecha e recua. */
export const heroScene: Scene = (section, gsap) => {
  const stage = section.querySelector<HTMLElement>("[data-stage]");
  if (!stage) return;

  gsap.fromTo(
    stage,
    { "--fold": 0, y: 0, scale: 1 },
    {
      "--fold": 1,
      // Desce mais devagar que o texto. Diminuir junto evita que a seção de baixo
      // corte a mídia.
      y: 40,
      scale: 0.92,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      },
    },
  );

  // De -1 a 1, a partir do meio da tela. Quanto cada cartão anda está em
  // hero-card, no motion.css.
  const mouse = { x: 0, y: 0 };
  const follow = {
    duration: 0.8,
    ease: "power3",
    onUpdate() {
      stage.style.setProperty("--mx", String(mouse.x));
      stage.style.setProperty("--my", String(mouse.y));
    },
  };
  const toX = gsap.quickTo(mouse, "x", follow);
  const toY = gsap.quickTo(mouse, "y", follow);

  function onMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    toX((event.clientX / window.innerWidth) * 2 - 1);
    toY((event.clientY / window.innerHeight) * 2 - 1);
  }
  function onLeave() {
    toX(0);
    toY(0);
  }
  section.addEventListener("pointermove", onMove);
  section.addEventListener("pointerleave", onLeave);
  return () => {
    section.removeEventListener("pointermove", onMove);
    section.removeEventListener("pointerleave", onLeave);
    stage.style.removeProperty("--mx");
    stage.style.removeProperty("--my");
  };
};
