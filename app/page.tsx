import { AboutPreview } from "@/components/sections/AboutPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Hero } from "@/components/sections/Hero";
import { SchedulePreview } from "@/components/sections/SchedulePreview";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <SchedulePreview />
      <ContactCTA />
    </>
  );
}
