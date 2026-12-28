import type { ComponentProps } from "react";
import {
  compactLogo,
  dove,
  socialIcons,
  type Drawing,
  type SocialNetwork,
} from "@cepl/core/brand";
import { church } from "@cepl/core/content/church";

type SvgProps = Omit<ComponentProps<"svg">, "viewBox" | "children">;

function DrawingSvg({ drawing, ...props }: SvgProps & { drawing: Drawing }) {
  return (
    <svg viewBox={drawing.viewBox} fill="currentColor" {...props}>
      {drawing.paths.map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

/** Pomba com a sigla, para o cabeçalho. */
export function Logo(props: SvgProps) {
  return (
    <DrawingSvg
      drawing={compactLogo}
      role="img"
      aria-label={church.acronym}
      {...props}
    />
  );
}

/** Só a pomba, sempre decorativa. */
export function DoveMark(props: SvgProps) {
  return <DrawingSvg drawing={dove} aria-hidden {...props} />;
}

export function SocialIcon({
  network,
  ...props
}: SvgProps & { network: SocialNetwork }) {
  return <DrawingSvg drawing={socialIcons[network]} aria-hidden {...props} />;
}
