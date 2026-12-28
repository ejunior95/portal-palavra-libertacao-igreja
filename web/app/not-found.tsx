import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <>
      <PageHeader title="Página não encontrada">
        O endereço mudou ou foi digitado errado.
      </PageHeader>
      <Section>
        <div className="flex flex-wrap gap-3">
          <Button href="/" tone="navy">
            Ir para o início
          </Button>
          <Button href="/agenda" tone="outline">
            Ver a agenda
          </Button>
        </div>
      </Section>
    </>
  );
}
