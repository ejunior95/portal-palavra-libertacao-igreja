import { useEffect, useRef, useSyncExternalStore } from "react";

/*
 * O versículo escolhido fica no endereço: "#v16" ou "#v6-7". Assim, o link
 * compartilhado já abre nele.
 *
 * Não use âncoras comuns para trocar de versículo: elas criam no histórico uma
 * entrada que o Next não reconhece, e o "voltar" para na página errada. Ele só
 * acompanha pushState e replaceState, que não avisam a tela. Daí este evento.
 */
const CHANGED = "verse-address";

const readVerses = () => /^#v(.+)/.exec(window.location.hash)?.[1] ?? "";

const addressOf = (verses: string) =>
  verses ? `#v${verses}` : window.location.pathname;

function scrollToVerses(verses: string) {
  const first = parseInt(verses) || 1;
  document.getElementById(`v${first}`)?.scrollIntoView();
}

function watch(notify: () => void) {
  const events = [CHANGED, "hashchange"];
  events.forEach((name) => window.addEventListener(name, notify));
  return () =>
    events.forEach((name) => window.removeEventListener(name, notify));
}

/** Marca o versículo sem rolar a página nem encher o histórico. */
export function markVerses(verses: string) {
  window.history.replaceState(null, "", addressOf(verses));
  window.dispatchEvent(new Event(CHANGED));
}

/** Vai até o versículo no capítulo que já está aberto. Vazio leva ao começo. */
export function goToVerses(verses: string) {
  window.history.pushState(null, "", addressOf(verses));
  window.dispatchEvent(new Event(CHANGED));
  scrollToVerses(verses);
}

/** Versículos que estão no endereço, como "16" ou "6-7". */
export function useVerses() {
  const verses = useSyncExternalStore(watch, readVerses, () => "");
  const last = useRef("");

  // O navegador já rola até "#v16", mas "#v6-7" não é o id de nada, e a página
  // abriria no começo. Quem volta para cá fica na posição em que estava.
  useEffect(() => {
    const arrived = readVerses();
    if (arrived.includes("-") && arrived !== last.current) {
      scrollToVerses(arrived);
    }
  }, []);
  useEffect(() => {
    last.current = verses;
  }, [verses]);

  return verses;
}
