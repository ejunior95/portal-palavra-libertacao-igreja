import { Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SocialIcon } from "@/components/brand/Logo";
import { ContactForm } from "@/components/forms/ContactForm";
import { VisitSection } from "@/components/sections/Visit";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SmartLink } from "@/components/ui/SmartLink";
import { church } from "@cepl/core/content/church";
import { emailUrl, phoneUrl, whatsappUrl } from "@cepl/core/links";
import { text } from "@cepl/core/variants";

export const metadata: Metadata = {
  title: "Contato",
  description: `Telefone, WhatsApp, e-mail e endereço da ${church.fullName}.`,
};

export default function ContatoPage() {
  const { phone, whatsapp, email } = church.contact;
  return (
    <>
      <PageHeader title="Fale com a gente">
        Tire dúvidas, conte sua história ou combine uma visita.
      </PageHeader>

      <Section tone="silver">
        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-20">
          <div>
            <h2 className={text.sectionTitle}>Contatos</h2>
            <ul className="mt-6 divide-y divide-silver-200 border-y border-silver-200">
              <ContactRow
                href={whatsappUrl(whatsapp.number)}
                label="WhatsApp"
                value={whatsapp.label}
              >
                <SocialIcon network="whatsapp" className="size-6" />
              </ContactRow>
              <ContactRow
                href={phoneUrl(phone.number)}
                label="Telefone"
                value={phone.label}
              >
                <Phone aria-hidden className="size-6" />
              </ContactRow>
              <ContactRow href={emailUrl(email)} label="E-mail" value={email}>
                <Mail aria-hidden className="size-6" />
              </ContactRow>
            </ul>
          </div>
          <ContactForm />
        </div>
      </Section>

      <VisitSection title="Onde estamos" />
    </>
  );
}

function ContactRow({
  href,
  label,
  value,
  children,
}: {
  href: string;
  label: string;
  value: string;
  children: ReactNode;
}) {
  return (
    <li>
      <SmartLink href={href} className="group flex items-center gap-4 py-4">
        <span className="shrink-0 text-blue-600">{children}</span>
        <span className="min-w-0">
          <span className="block text-silver-600">{label}</span>
          <span className="block font-semibold underline-offset-4 [overflow-wrap:anywhere] group-hover:underline">
            {value}
          </span>
        </span>
      </SmartLink>
    </li>
  );
}
