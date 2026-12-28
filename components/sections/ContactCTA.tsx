import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function ContactCTA() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-gold-light/20 to-white px-8 py-12 text-center md:px-16 md:py-16">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Venha nos visitar
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
            Estamos de portas abertas para recebê-lo. Traga sua família e venha
            experimentar a presença de Deus conosco.
          </p>
          <p className="mt-4 text-sm font-medium text-gold-dark">
            {siteConfig.address.full}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contato">Entre em contato</Button>
            <Button href={siteConfig.contact.whatsapp} variant="secondary">
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
