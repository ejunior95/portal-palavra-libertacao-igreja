import type { SocialNetwork } from "./brand.ts";
import { church } from "./content/church.ts";
import { facebookUrl, instagramUrl, whatsappUrl, youtubeUrl } from "./links.ts";

export type SocialLink = { network: SocialNetwork; label: string; url: string };

const { instagram, youtube, facebook } = church.social;

const candidates: (Omit<SocialLink, "url"> & { url: string | null })[] = [
  {
    network: "instagram",
    label: "Instagram",
    url: instagram && instagramUrl(instagram),
  },
  { network: "youtube", label: "YouTube", url: youtube && youtubeUrl(youtube) },
  {
    network: "facebook",
    label: "Facebook",
    url: facebook && facebookUrl(facebook),
  },
  {
    network: "whatsapp",
    label: "WhatsApp",
    url: whatsappUrl(church.contact.whatsapp.number),
  },
];

/** Só as redes que já têm perfil cadastrado em content/church. */
export const socialLinks = candidates.filter((link): link is SocialLink =>
  Boolean(link.url),
);
