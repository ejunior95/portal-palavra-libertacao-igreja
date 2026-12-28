import { SocialIcon } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { LazyFrame } from "@/components/ui/LazyFrame";
import { Section } from "@/components/ui/Section";
import { SetupNote } from "@/components/ui/SetupNote";
import { church } from "@cepl/core/content/church";
import { instagramEmbedUrl, instagramUrl } from "@cepl/core/links";
import { text } from "@cepl/core/variants";

/**
 * Últimos posts do perfil, pelo quadro oficial do Instagram: só precisa do
 * nome do perfil. Quando houver acesso à conta, uma grade própria entra no
 * lugar do iframe.
 */
export function InstagramFeed() {
  const handle = church.social.instagram;
  if (!handle && process.env.NODE_ENV !== "development") return null;

  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-20">
        <div>
          <h2 className={text.sectionTitle}>A semana da igreja no Instagram</h2>
          <p className={`mt-3 max-w-md text-silver-600 ${text.lead}`}>
            Fotos e vídeos dos cultos, dos batismos e do dia a dia da nossa
            comunidade.
          </p>
          {handle && (
            <Button
              href={instagramUrl(handle)}
              tone="navy"
              // Em telas de 320 px, o nome do perfil só cabe com menos margem.
              className="mt-6 max-[22.5rem]:px-2"
            >
              <SocialIcon network="instagram" className="size-5" />
              Seguir @{handle}
            </Button>
          )}
        </div>
        {handle ? (
          <div className="@container relative isolate overflow-hidden rounded-card border border-silver-200 bg-white">
            {/* Aparece só enquanto o Instagram carrega. */}
            <SocialIcon
              network="instagram"
              className="absolute top-1/2 left-1/2 -z-10 size-14 -translate-1/2 text-silver-200"
            />
            {/* A altura acompanha o quadro: cabeçalho mais 2 linhas de 3 posts. */}
            <LazyFrame
              src={instagramEmbedUrl(handle)}
              title={`Últimas publicações de @${handle} no Instagram`}
              className="block h-[calc(100cqw*2/3+9.75rem)] w-full"
            />
          </div>
        ) : (
          <SetupNote>
            Os posts aparecem aqui. Falta o nome do perfil: preencha{" "}
            <strong>social.instagram</strong> em packages/core/content/church.ts.
          </SetupNote>
        )}
      </div>
    </Section>
  );
}
