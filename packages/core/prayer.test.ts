import { describe, expect, it } from "vitest";
import { emailUrl, whatsappUrl } from "./links.ts";
import { PRAYER_MAX_LENGTH, prayerError, prayerMessage } from "./prayer.ts";

const base = { name: "", contact: "", confidential: false };

describe("pedido de oração", () => {
  it("exige um pedido escrito e respeita o limite", () => {
    expect(prayerError("   ")).not.toBeNull();
    expect(prayerError("a".repeat(PRAYER_MAX_LENGTH + 1))).not.toBeNull();
    expect(prayerError("Pela minha família")).toBeNull();
  });

  it("aceita pedido anônimo", () => {
    expect(prayerMessage({ ...base, request: "Pela minha família" })).toBe(
      "Pedido de oração pelo site\n\nPela minha família\n\nNome: prefiro não me identificar",
    );
  });

  it("avisa quando é sigiloso e inclui o contato", () => {
    const text = prayerMessage({
      name: "Ana",
      contact: "11 99999-0000",
      request: "Saúde",
      confidential: true,
    });
    expect(text).toContain("Sigiloso");
    expect(text).toContain("Nome: Ana\nContato: 11 99999-0000");
  });

  it("não quebra o link com acento, & ou quebra de linha", () => {
    const text = "Oração & fé\npor João";
    expect(new URL(whatsappUrl("5511", text)).searchParams.get("text")).toBe(
      text,
    );
    expect(emailUrl("a@b.c", "Olá", text)).toBe(
      "mailto:a@b.c?subject=Ol%C3%A1&body=Ora%C3%A7%C3%A3o%20%26%20f%C3%A9%0Apor%20Jo%C3%A3o",
    );
  });
});
