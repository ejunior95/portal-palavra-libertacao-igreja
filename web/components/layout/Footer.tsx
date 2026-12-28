import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Section";
import { SmartLink } from "@/components/ui/SmartLink";
import { formatTime, weekdayName } from "@cepl/core/agenda";
import { weeklyServices } from "@cepl/core/content/agenda";
import { addressLines, church, fullAddress } from "@cepl/core/content/church";
import { directionsUrl, emailUrl, phoneUrl } from "@cepl/core/links";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const { phone, email } = church.contact;

  return (
    <footer
      data-surface="navy"
      className="bg-navy-950 pt-16 pb-[calc(var(--tabbar-h)+env(safe-area-inset-bottom)+2rem)] text-silver-300"
    >
      <Container className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-16">
        <div className="md:col-span-2 lg:col-span-1">
          <Image
            src="/brand/logo-cepl.svg"
            alt={church.fullName}
            width={1250}
            height={504}
            className="h-auto w-64"
          />
          <p className="mt-6 mb-3 max-w-xs">{church.tagline}</p>
          <SocialLinks onNavy />
        </div>

        {/* No celular a aba Agenda já está sempre à mão. */}
        <div className="max-md:hidden">
          <Heading>Cultos</Heading>
          <ul className="mt-4 space-y-4">
            {weeklyServices.map((service) => (
              <li key={service.id}>
                <p className="font-semibold text-white">
                  {weekdayName(service.weekday)}, {formatTime(service.time)}
                </p>
                <p>{service.title}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Heading>Onde estamos</Heading>
          <address className="mt-4 not-italic">
            {addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <FooterLink href={directionsUrl(fullAddress)}>
              Traçar rota
            </FooterLink>
            <FooterLink href={phoneUrl(phone.number)}>{phone.label}</FooterLink>
            <FooterLink href={emailUrl(email)}>{email}</FooterLink>
          </address>
        </div>
      </Container>

      <Container className="mt-14">
        <p className="border-t border-navy-800 pt-6">© {church.fullName}</p>
      </Container>
    </footer>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="font-display text-2xl text-white">{children}</h2>;
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <SmartLink
      href={href}
      className="flex min-h-12 items-center text-white underline decoration-navy-700 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-gold-300"
    >
      {children}
    </SmartLink>
  );
}
