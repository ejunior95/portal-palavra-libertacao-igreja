"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { goToVerses } from "./verse-address";

/** Link para uma passagem, no formato de `passagePath`. */
export function PassageLink({
  path,
  children,
}: {
  path: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [chapter, verses] = path.split("#v");
  return (
    <Link
      href={path}
      onNavigate={(event) => {
        if (chapter !== pathname) return;
        event.preventDefault();
        goToVerses(verses);
      }}
      className="inline-flex min-h-12 items-center font-semibold text-blue-600 underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}
