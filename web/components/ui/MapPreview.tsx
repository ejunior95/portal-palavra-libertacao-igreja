import { church, fullAddress } from "@cepl/core/content/church";
import { mapEmbedUrl } from "@cepl/core/links";

/** Google Maps em satélite. Carrega sozinho, pouco antes de aparecer na tela. */
export function MapPreview() {
  return (
    <iframe
      src={mapEmbedUrl(fullAddress)}
      title={`Mapa com a localização da ${church.fullName}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className="aspect-4/3 w-full rounded-card bg-silver-100 md:aspect-16/9"
    />
  );
}
