import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function ArrowLink({
  href,
  onNavy = false,
  children,
}: {
  href: string;
  onNavy?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center gap-2 font-semibold underline-offset-4 hover:underline ${
        onNavy ? "text-gold-300" : "text-blue-600"
      }`}
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-5 transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}
