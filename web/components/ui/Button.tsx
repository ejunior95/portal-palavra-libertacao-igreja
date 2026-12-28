import type { ComponentProps } from "react";
import { button, type ButtonSize, type ButtonTone } from "@cepl/core/variants";
import { SmartLink, type SmartLinkProps } from "./SmartLink";

const hover: Record<ButtonTone, string> = {
  gold: "hover:bg-gold-200",
  navy: "hover:bg-navy-700",
  outline: "hover:border-navy-900 hover:bg-silver-50",
  outlineOnNavy: "hover:border-white hover:bg-navy-800",
  live: "hover:bg-live-dark",
};

type ButtonProps = { tone?: ButtonTone; size?: ButtonSize } & (
  SmartLinkProps | ({ href?: undefined } & ComponentProps<"button">)
);

/** Botão ou link com a mesma aparência: com `href` vira link. */
export function Button({
  tone = "gold",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const classes = [
    button.box,
    button.label,
    button.tones[tone].box,
    button.tones[tone].label,
    button.sizes[size].box,
    button.sizes[size].label,
    hover[tone],
    // No celular, sozinho na linha, ocupa a largura toda.
    "cursor-pointer transition-colors active:translate-y-px sm:w-fit",
    className,
  ].join(" ");

  return props.href === undefined ? (
    <button type="button" {...props} className={classes} />
  ) : (
    <SmartLink {...props} className={classes} />
  );
}
