"use client";

import { useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { church } from "@cepl/core/content/church";
import { emailUrl } from "@cepl/core/links";

/** Abre o e-mail com a mensagem pronta. Na Fase 2 o envio passa a ser direto. */
export function ContactForm() {
  const [opened, setOpened] = useState(false);

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const message = String(data.get("message")).trim();
    window.location.href = emailUrl(
      church.contact.email,
      `Mensagem de ${name} pelo site`,
      `${message}\n\n${name}`,
    );
    setOpened(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-5 rounded-card border border-silver-200 bg-white p-5 md:p-8"
    >
      <h2 className="font-display text-2xl">Envie uma mensagem</h2>
      <Field name="name" label="Seu nome" autoComplete="name" required />
      <Field
        multiline
        name="message"
        label="Mensagem"
        maxLength={1000}
        required
      />
      <Button type="submit" tone="navy">
        Enviar por e-mail
      </Button>
      <p role="status" className={opened ? "" : "sr-only"}>
        {opened &&
          "Sua mensagem está pronta no aplicativo de e-mail: é só enviar por lá. Se ele não abriu, use o WhatsApp."}
      </p>
    </form>
  );
}
