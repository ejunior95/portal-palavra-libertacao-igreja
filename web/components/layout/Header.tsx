"use client";

import { HandHeart } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { LiveDot } from "@/components/ui/LiveDot";
import { headerItems, isActivePath } from "@cepl/core/navigation";

function watchScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

/** Transparente no topo, sobre a abertura azul de cada página; sólido ao rolar. */
export function Header() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    watchScroll,
    () => window.scrollY > 8,
    () => false,
  );

  return (
    <header
      data-surface="navy"
      // Com nome próprio, fica parado enquanto a página muda (motion.css).
      className={`sticky top-0 z-40 h-(--header-h) text-white transition-colors duration-300 desktop:[view-transition-name:header] ${
        scrolled ? "bg-navy-950" : ""
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="shrink-0 py-2">
          <Logo className="h-8 w-auto lg:h-9" />
        </Link>

        <nav aria-label="Principal" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {headerItems.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  aria-current={
                    isActivePath(pathname, item.path) ? "page" : undefined
                  }
                  className="flex min-h-12 items-center gap-2 px-2 font-medium whitespace-nowrap underline-offset-8 xl:px-2.5 hover:text-gold-300 aria-[current=page]:text-gold-300 aria-[current=page]:underline"
                >
                  {item.path === "/ao-vivo" && (
                    <LiveDot className="text-live" />
                  )}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Button href="/oracao" className="shrink-0 px-4">
          <HandHeart aria-hidden className="size-5 max-[22.5rem]:hidden" />
          Pedir oração
        </Button>
      </div>
    </header>
  );
}
