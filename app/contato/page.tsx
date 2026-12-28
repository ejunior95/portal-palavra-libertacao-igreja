import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contato",
  description: `Entre em contato com a ${siteConfig.name}. Estamos prontos para recebê-lo.`,
};

export default function ContatoPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-border bg-gold-light/10 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            title="Contato"
            subtitle="Estamos à disposição para orar por você, tirar dúvidas ou recebê-lo em nossa igreja."
            centered
          />
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:px-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Informações
            </h2>
            <address className="mt-6 space-y-4 not-italic">
              <div>
                <p className="text-sm font-medium text-gold-dark">Endereço</p>
                <p className="mt-1 text-muted">{siteConfig.address.full}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gold-dark">Telefone</p>
                <a
                  href={siteConfig.contact.phoneLink}
                  className="mt-1 block text-muted hover:text-gold-dark"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
              <div>
                <p className="text-sm font-medium text-gold-dark">WhatsApp</p>
                <a
                  href={siteConfig.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-muted hover:text-gold-dark"
                >
                  {siteConfig.contact.whatsappLabel}
                </a>
              </div>
              <div>
                <p className="text-sm font-medium text-gold-dark">E-mail</p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="mt-1 block text-muted hover:text-gold-dark"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </address>

            <a
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gold-dark"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Enviar mensagem no WhatsApp
            </a>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="pb-16 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="mb-6 text-xl font-semibold text-foreground">
            Como chegar
          </h2>
          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              src={siteConfig.mapsEmbedUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Mapa — ${siteConfig.name}`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
