import { CalendarDays, Navigation, Radio } from "lucide-react";
import { Suspense } from "react";
import { Button } from "@/components/ui/Button";
import { describeOccurrence, nextOccurrences } from "@cepl/core/agenda";
import { specialEvents, weeklyServices } from "@cepl/core/content/agenda";
import { church, fullAddress } from "@cepl/core/content/church";
import { heroSlides } from "@cepl/core/content/hero";
import { directionsUrl } from "@cepl/core/links";
import { getNow } from "@/lib/now";
import { HeroArt } from "./HeroArt";
import { HeroCarousel } from "./HeroCarousel";

// Dois botões lado a lado mesmo num celular estreito, onde os ícones saem.
const action = "max-sm:grow max-sm:px-3 max-sm:text-base short:min-h-12";
const actionIcon = "hidden size-5 @[21rem]:block";

export function Hero() {
  const copy = <Copy />;
  return heroSlides.length > 0 ? (
    <HeroCarousel slides={heroSlides}>{copy}</HeroCarousel>
  ) : (
    <HeroArt>{copy}</HeroArt>
  );
}

function Copy() {
  return (
    <div className="@container">
      <h1 className="font-display">
        <span className="block text-[clamp(1.25rem,5.4cqi,2.25rem)] leading-tight text-gold-300">
          {church.denomination}
        </span>
        <span className="mt-1 block text-[clamp(2.5rem,min(14.5cqi,15svh),6.5rem)] leading-[1.04] short:text-[min(8.6cqi,3rem)]">
          {church.name}
        </span>
      </h1>
      <p className="mt-5 hidden max-w-md text-xl text-silver-300 [@media(min-height:40rem)]:landscape:block">
        {church.tagline}
      </p>

      <Suspense
        fallback={<div className="mt-4 h-[3.1rem] landscape:mt-6 short:mt-3" />}
      >
        <NextService />
      </Suspense>

      <div className="mt-5 flex flex-wrap gap-3 short:mt-3">
        <Button
          href="/ao-vivo"
          tone="live"
          size="lg"
          className={`hidden on-air:flex ${action}`}
        >
          <Radio aria-hidden className={actionIcon} />
          Assistir ao vivo
        </Button>
        <Button href={directionsUrl(fullAddress)} size="lg" className={action}>
          <Navigation aria-hidden className={actionIcon} />
          Como chegar
        </Button>
        <Button
          href="/agenda"
          tone="outlineOnNavy"
          size="lg"
          className={`on-air:hidden ${action}`}
        >
          <CalendarDays aria-hidden className={actionIcon} />
          Nossa agenda
        </Button>
      </div>
    </div>
  );
}

async function NextService() {
  const now = await getNow();
  const { timeZone } = church;
  const [next] = nextOccurrences(
    { weekly: weeklyServices, special: specialEvents, now, timeZone },
    1,
  );
  if (!next) return null;

  return (
    <p className="mt-4 text-lg leading-snug landscape:mt-6 short:mt-3">
      <strong className="block font-semibold text-gold-300">
        {describeOccurrence(next, now, timeZone).sentence}
      </strong>
      <span className="block text-silver-300">{next.title}</span>
    </p>
  );
}
