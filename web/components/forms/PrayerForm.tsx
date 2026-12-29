"use client";

import { Mail } from "lucide-react";
import { useLayoutEffect, useRef, useState, type SubmitEvent } from "react";
import { SocialIcon } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { church } from "@cepl/core/content/church";
import { emailUrl, whatsappUrl } from "@cepl/core/links";
import {
  PRAYER_MAX_LENGTH,
  prayerError,
  prayerMessage,
  prayerSubject,
} from "@cepl/core/prayer";

type Channel = "whatsapp" | "email";

/**
 * Monta o pedido e abre o WhatsApp ou o e-mail com o texto pronto.
 * Na Fase 2 o envio passa a ser direto para o e-mail da igreja.
 *
 * Com `wide`, o computador mostra o pedido de um lado e o resto do outro. É para
 * quando o formulário tem a largura da página só para ele.
 */
export function PrayerForm({ wide = false }: { wide?: boolean }) {
  const form = useRef<HTMLFormElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [openedIn, setOpenedIn] = useState<Channel | null>(null);
  const opened = useRef(false);

  function clear() {
    form.current?.reset();
    opened.current = false;
    setOpenedIn(null);
    setError(null);
  }

  // O Next guarda a página anterior montada, com o que foi digitado. Depois de
  // enviado, o pedido não deve reaparecer num aparelho compartilhado.
  useLayoutEffect(() => {
    const element = form.current;
    return () => {
      if (!opened.current) return;
      element?.reset();
      opened.current = false;
      setOpenedIn(null);
    };
  }, []);

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget, event.nativeEvent.submitter);
    const read = (name: string) => String(data.get(name) ?? "");

    const problem = prayerError(read("request"));
    setError(problem);
    if (problem) {
      event.currentTarget.querySelector("textarea")?.focus();
      return;
    }

    const message = prayerMessage({
      name: read("name"),
      contact: read("contact"),
      request: read("request"),
      confidential: data.has("confidential"),
    });
    const channel = read("channel") as Channel;
    const { whatsapp, email } = church.contact;
    if (channel === "whatsapp") {
      window.open(whatsappUrl(whatsapp.number, message), "_blank", "noopener");
    } else {
      window.location.href = emailUrl(email, prayerSubject, message);
    }
    opened.current = true;
    setOpenedIn(channel);
  }

  return (
    <form
      ref={form}
      onSubmit={onSubmit}
      noValidate
      className={`flex flex-col gap-5 rounded-card border border-silver-200 bg-white p-5 md:p-8 ${
        wide ? "lg:grid lg:grid-cols-2 lg:gap-8" : ""
      }`}
    >
      <Field
        multiline
        name="request"
        label="Seu pedido"
        required
        maxLength={PRAYER_MAX_LENGTH}
        error={error}
      />
      <div className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="name" label="Nome (opcional)" autoComplete="name" />
          <Field
            name="contact"
            label="Contato (opcional)"
            placeholder="WhatsApp ou e-mail"
          />
        </div>
        <label className="flex min-h-12 cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            name="confidential"
            className="size-6 shrink-0 accent-navy-900"
          />
          Pedido sigiloso: só a liderança pastoral lê
        </label>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-wrap">
          <Button
            type="submit"
            name="channel"
            value="whatsapp"
            tone="navy"
            className="sm:flex-1 lg:flex-auto"
          >
            <SocialIcon network="whatsapp" className="size-5" />
            Enviar pelo WhatsApp
          </Button>
          <Button
            type="submit"
            name="channel"
            value="email"
            tone="outline"
            className="sm:flex-1 lg:flex-auto"
          >
            <Mail aria-hidden className="size-5" />
            Enviar por e-mail
          </Button>
        </div>

        <div>
          <div role="status">
            {openedIn && (
              <div className="mb-5 rounded-control bg-silver-100 p-4">
                <p>
                  <strong className="font-semibold">Falta só um toque.</strong>{" "}
                  {openedIn === "whatsapp"
                    ? "Seu pedido está pronto no WhatsApp: é só tocar em enviar por lá."
                    : "Seu pedido está pronto no aplicativo de e-mail: é só enviar por lá."}{" "}
                  Não abriu? Tente pelo outro botão.
                </p>
                <button
                  type="button"
                  onClick={clear}
                  className="mt-1 min-h-12 cursor-pointer font-semibold text-blue-600 underline-offset-4 hover:underline"
                >
                  Limpar e fazer outro pedido
                </button>
              </div>
            )}
          </div>
          <p className="text-base text-silver-600">
            Usamos o que você escrever só para orar e, se deixar contato, para
            responder. O site não guarda nada.
          </p>
        </div>
      </div>
    </form>
  );
}
