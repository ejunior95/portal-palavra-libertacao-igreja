"use client";

import { FormEvent } from "react";
import { siteConfig } from "@/lib/site-config";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    const subject = encodeURIComponent(`Contato via site — ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`,
    );

    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-white p-6 md:p-8"
    >
      <h2 className="text-xl font-semibold text-foreground">
        Envie uma mensagem
      </h2>
      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-foreground"
          >
            Nome
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-1 w-full rounded-lg border border-border px-4 py-3 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-foreground"
          >
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-lg border border-border px-4 py-3 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
          />
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-foreground"
          >
            Mensagem
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="mt-1 w-full resize-none rounded-lg border border-border px-4 py-3 text-sm outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-gold px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gold-dark sm:w-auto"
        >
          Enviar mensagem
        </button>
      </div>
    </form>
  );
}
