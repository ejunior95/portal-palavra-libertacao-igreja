import { Hero } from "@/components/hero/Hero";
import { DailyWord } from "@/components/sections/DailyWord";
import { InstagramFeed } from "@/components/sections/InstagramFeed";
import { NewsSection } from "@/components/sections/News";
import { PrayerSection } from "@/components/sections/Prayer";
import { UpcomingAgenda } from "@/components/sections/UpcomingAgenda";
import { VisitSection } from "@/components/sections/Visit";
import { WorshipSection } from "@/components/sections/Worship";
import { schemaHours } from "@cepl/core/agenda";
import { weeklyServices } from "@cepl/core/content/agenda";
import { church } from "@cepl/core/content/church";
import { socialLinks } from "@cepl/core/social";
import { siteUrl } from "@/lib/site-url";

// Mostra ao Google que o site é de uma igreja, com endereço e horários.
const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Church",
  name: church.fullName,
  alternateName: church.acronym,
  description: church.description,
  url: siteUrl.href,
  logo: new URL("/brand/icon-512.png", siteUrl).href,
  telephone: `+${church.contact.phone.number}`,
  email: church.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${church.address.street}, ${church.address.neighborhood}`,
    addressLocality: church.address.city,
    addressRegion: church.address.state,
    postalCode: church.address.zip,
    addressCountry: "BR",
  },
  openingHours: weeklyServices.map(schemaHours),
  sameAs: socialLinks
    .filter(({ network }) => network !== "whatsapp")
    .map(({ url }) => url),
}).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <Hero />
      <DailyWord />
      {/* Fundos alternados, mesmo quando uma das seções não aparece. */}
      <div className="*:even:bg-silver-50">
        <UpcomingAgenda />
        <WorshipSection />
        <InstagramFeed />
        <NewsSection />
        <PrayerSection />
        <VisitSection />
      </div>
    </>
  );
}
