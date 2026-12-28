"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { LiveDot } from "@/components/ui/LiveDot";
import { activeTabPath, tabs } from "@cepl/core/navigation";

/** Navegação do celular e do tablet. No app, vira a barra de abas nativa. */
export function TabBar() {
  const pathname = usePathname();
  const activePath = activeTabPath(pathname);

  return (
    <nav
      aria-label="Abas"
      data-surface="navy"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-800 bg-navy-950 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto flex h-(--tabbar-h) max-w-xl">
        {tabs.map((tab) => {
          const active = tab.path === activePath;
          return (
            <li key={tab.path} className="min-w-0 flex-1">
              <Link
                href={tab.path}
                aria-current={
                  active ? (tab.path === pathname ? "page" : "true") : undefined
                }
                className={`flex h-full flex-col items-center justify-center gap-1 text-[0.8125rem] leading-none focus-visible:-outline-offset-4 ${
                  active
                    ? "font-semibold text-gold-300"
                    : "font-medium text-silver-300"
                }`}
              >
                <span className="relative">
                  <Icon name={tab.icon} className="size-6" />
                  {tab.path === "/ao-vivo" && (
                    <LiveDot className="absolute -top-0.5 -right-1.5 text-live" />
                  )}
                </span>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
