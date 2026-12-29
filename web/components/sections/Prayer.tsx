import { PrayerForm } from "@/components/forms/PrayerForm";
import { Section } from "@/components/ui/Section";
import { text } from "@cepl/core/variants";

export function PrayerSection() {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-20">
        {/* Acompanha o formulário, que é mais alto, enquanto a página rola. */}
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
          <h2 className={text.sectionTitle}>Podemos orar por você?</h2>
          <p className={`mt-3 max-w-md text-silver-600 ${text.lead}`}>
            Conte o que está no seu coração. Nossa equipe de intercessão
            apresenta cada pedido a Deus.
          </p>
        </div>
        <PrayerForm />
      </div>
    </Section>
  );
}
