"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NoticeBar } from "@/components/layout/notice-bar";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const NAV_LINKS = [
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/blog", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/sobre", label: "Sobre" },
] as const;

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const transition =
  "transition-colors duration-(--duration-state-change) ease-state-change";

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  // Associar o menu ao pathname fecha-o automaticamente em qualquer navegação.
  const [menuPathname, setMenuPathname] = useState<string | null>(null);
  const menuOpen = menuPathname === pathname;

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPathname(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md">
        <NoticeBar />

        <div className="mx-auto flex h-s-64 w-full max-w-[1200px] items-center justify-between px-s-16 sm:px-s-24">
          <Link
            href="/"
            aria-label="John Doe — página inicial"
            className={cn(
              "rounded-sm font-mono text-small font-medium tracking-tight text-foreground",
              transition,
              "hover:text-primary",
              focusRing,
            )}
          >
            <span className="text-primary">~/</span>
            <span>Edson Gaspar</span>
            <span aria-hidden="true" className="cursor-blink text-primary">
              _
            </span>
          </Link>

          <div className="flex items-center gap-s-16 md:gap-s-24">
            <nav aria-label="Navegação principal" className="hidden md:block">
              <ul className="flex items-center gap-s-24 lg:gap-s-32">
                {NAV_LINKS.map(({ href, label }) => {
                  const active = isActivePath(pathname, href);

                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "inline-flex items-center border-b-2 pb-s-4 font-small text-small",
                          transition,
                          "hover:text-primary",
                          focusRing,
                          active
                            ? "border-primary text-primary"
                            : "border-transparent text-muted-foreground",
                        )}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <button
              type="button"
              onClick={() =>
                setMenuPathname((current) =>
                  current === pathname ? null : pathname,
                )
              }
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-navigation" : undefined}
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className={cn(
                "inline-flex h-s-32 w-s-32 items-center justify-center rounded-md border border-border bg-background/60 text-foreground",
                transition,
                "hover:border-primary hover:text-primary",
                focusRing,
                "md:hidden",
              )}
            >
              {menuOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>

            <ThemeToggle />
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-navigation"
            className="max-h-[calc(100dvh-8rem)] w-full overflow-y-auto border-t border-border bg-background/95 backdrop-blur-md md:hidden"
          >
            <nav
              aria-label="Navegação mobile"
              className="mx-auto w-full max-w-[1200px] px-s-16 py-s-16"
            >
              <ul className="flex flex-col gap-s-8">
                {NAV_LINKS.map(({ href, label }) => {
                  const active = isActivePath(pathname, href);

                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMenuPathname(null)}
                        className={cn(
                          "flex w-full items-center rounded-sm border-l-2 px-s-12 py-s-8 font-small text-small",
                          transition,
                          "hover:text-primary",
                          focusRing,
                          active
                            ? "border-primary bg-accent/50 text-primary"
                            : "border-transparent text-muted-foreground hover:bg-muted",
                        )}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        )}
      </header>

      {/* Espaçador invisível com a mesma altura da faixa + header fixos,
          garantindo que o conteúdo nunca fica oculto atrás da navegação. */}
      <div aria-hidden="true" className="invisible select-none">
        <NoticeBar />
        <div className="h-s-64" />
      </div>
    </>
  );
}
