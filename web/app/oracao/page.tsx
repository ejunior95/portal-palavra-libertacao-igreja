import type { Metadata } from "next";
import { PrayerForm } from "@/components/forms/PrayerForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { church } from "@cepl/core/content/church";

export const metadata: Metadata = {
  title: "Pedido de oração",
  description: `Envie seu pedido de oração para a ${church.fullName}.`,
};

export default function OracaoPage() {
  return (
    <>
      <PageHeader title="Podemos orar por você?">
        Conte o que está no seu coração. Nossa equipe de intercessão apresenta
        cada pedido a Deus.
      </PageHeader>
      <Section tone="silver" className="pt-8 md:pt-12">
        <div className="max-w-2xl lg:max-w-none">
          <PrayerForm wide />
        </div>
      </Section>
    </>
  );
}
