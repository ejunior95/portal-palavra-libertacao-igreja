import Link from "next/link";
import type { ComponentProps } from "react";

export type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
};

/** Página do site abre na mesma aba; endereço de fora abre em outra. */
export function SmartLink({ href, ...props }: SmartLinkProps) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  const external = href.startsWith("http") && {
    target: "_blank",
    rel: "noopener noreferrer",
  };
  return <a href={href} {...external} {...props} />;
}
