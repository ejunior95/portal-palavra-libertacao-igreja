import type { ReactNode } from "react";
import { badge, type BadgeTone } from "@cepl/core/variants";

export function Badge({
  tone = "silver",
  children,
}: {
  tone?: BadgeTone;
  children: ReactNode;
}) {
  const { box, label } = badge.tones[tone];
  return (
    <span className={`${badge.box} ${badge.label} ${box} ${label}`}>
      {children}
    </span>
  );
}
