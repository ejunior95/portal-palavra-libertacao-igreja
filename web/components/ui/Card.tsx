import type { ComponentProps } from "react";
import { card, type CardTone } from "@cepl/core/variants";

export function Card({
  tone = "white",
  className = "",
  ...props
}: ComponentProps<"div"> & { tone?: CardTone }) {
  return (
    <div
      data-surface={tone === "navy" ? "navy" : undefined}
      className={`${card.box} ${card.tones[tone]} ${className}`}
      {...props}
    />
  );
}
