import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Só use-scene.ts importa este arquivo, e com import(). É o que deixa o GSAP num
// pacote à parte, que o celular não baixa.
gsap.registerPlugin(ScrollTrigger);

export { gsap };
