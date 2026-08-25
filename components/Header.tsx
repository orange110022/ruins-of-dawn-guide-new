"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/i18n";

interface HeaderProps {
  locale: Locale;
  dict: Dict;
}

interface NavItem {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
}

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const p = (path: string) => `/${locale}${path === "/" ? "" : path}`;

  const nav: NavItem[] = [
    { href: "/", label: dict.nav.home },
    {
      href: "/guide",
      label: dict.nav.guide,
      children: [
        { href: "/guide", label: dict.nav.guide + " — Hub" },
        { href: "/guide/beginner-tips", label: dict.dropdown.beginner },
        { href: "/guide/forging", label: dict.dropdown.forging },
        { href: "/guide/rune-crafting", label: dict.dropdown.runes },
        { href: "/guide/rift-invasion-bosses", label: dict.dropdown.riftBosses },
      ],
    },
    {
      href: "/builds",
      label: dict.nav.builds,
      children: [
        { href: "/builds", label: dict.dropdown.bestBuilds },
        { href: "/builds/warrior-endgame", label: dict.dropdown.warriorEndgame },
      ],
    },
    {
      href: "/gear/legendary-gear",
      label: dict.nav.gear,
    },
    {
      href: "/resources",
      label: dict.nav.resources,
      children: [
        { href: "/resources", label: dict.nav.resources + " — Hub" },
        { href: "/resources/ruin-gems", label: dict.dropdown.ruinGems },
      ],
    },
    { href: "/review", label: dict.nav.review },
  ];

  // close menus when route changes
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // close menus on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isActive = (href: string) => {
    const target = p(href);
    if (href === "/") return pathname === target || pathname === target + "/";
    return pathname.startsWith(target);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-toxic/20 bg-ruin-950/92 backdrop-blur-md"
    >
      {/* top ticker */}
      <div className="hidden border-b border-toxic/10 bg-ruin-900/60 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1 font-mono text-[0.65rem] tracking-[0.14em] text-ash/faint">
          <span>
            SYS.LOG <span className="text-toxic/70">//</span> DAWN BEACON ACTIVE
          </span>
          <a
            href="https://store.steampowered.com/app/4364910/Ruins_of_Dawn/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ash/dim transition-colors hover:text-toxic"
          >
            {dict.nav.steam} ↗
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link href={p("/")} className="group flex items-center gap-3 shrink-0">
          <span className="relative grid h-9 w-9 place-items-center border border-toxic/50 bg-toxic/10 clip-corner-sm shadow-neon-toxic">
            <span className="font-display text-sm font-black text-toxic">R</span>
          </span>
          <span className="leading-tight">
            <span className="glitch block font-display text-sm font-black tracking-[0.12em] text-e2f0e5 sm:text-base" data-text="RUINS OF DAWN">
              RUINS OF DAWN
            </span>
            <span className="block font-mono text-[0.6rem] tracking-[0.3em] text-toxic/70">
              GUIDE // WIKI
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={p(item.href)}
                  className={`flex items-center gap-1.5 px-3 py-2 font-heading text-[0.82rem] font-semibold uppercase tracking-wider transition-colors ${
                    isActive(item.href)
                      ? "text-toxic text-glow-toxic"
                      : "text-ash/85 hover:text-toxic"
                  }`}
                >
                  {item.label}
                  <span className="text-[0.6rem] text-ash/faint" aria-hidden>▾</span>
                </Link>
                {openDropdown === item.href && (
                  <div className="absolute left-0 top-full min-w-56 border border-toxic/25 bg-ruin-950/97 py-1.5 shadow-card-ruin backdrop-blur-sm">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={p(child.href)}
                        className={`block px-4 py-2 text-[0.82rem] transition-colors ${
                          pathname === p(child.href)
                            ? "bg-toxic/10 text-toxic"
                            : "text-ash/85 hover:bg-toxic/8 hover:text-toxic"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={p(item.href)}
                className={`px-3 py-2 font-heading text-[0.82rem] font-semibold uppercase tracking-wider transition-colors ${
                  isActive(item.href)
                    ? "text-toxic text-glow-toxic"
                    : "text-ash/85 hover:text-toxic"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
          <LanguageSwitcher current={locale} dict={dict} />
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher current={locale} dict={dict} compact />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.nav.close : dict.nav.menu}
            className="grid h-9 w-9 place-items-center border border-toxic/40 bg-toxic/8 text-toxic clip-corner-sm"
          >
            <span className="font-mono text-sm">{mobileOpen ? "✕" : "≡"}</span>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav
          className="border-t border-toxic/15 bg-ruin-950/98 px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={p(item.href)}
                  className={`block px-3 py-2.5 font-heading text-sm font-semibold uppercase tracking-wider ${
                    isActive(item.href) ? "text-toxic" : "text-ash/90"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ml-4 border-l border-toxic/15 pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={p(child.href)}
                          className="block px-2 py-1.5 text-[0.85rem] text-ash/70"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function LanguageSwitcher({
  current,
  dict,
  compact = false,
}: {
  current: Locale;
  dict: Dict;
  compact?: boolean;
}) {
  const pathname = usePathname() || `/${current}`;
  const locales: Locale[] = ["en", "es"];
  const localeNames: Record<Locale, string> = {
    en: "English",
    es: "Español",
  };

  const swap = (target: Locale) => {
    const segments = pathname.split("/");
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  };

  return (
    <div className="relative group">
      <button
        type="button"
        className={`flex items-center gap-1.5 border border-void/40 bg-void/8 px-2.5 py-2 font-mono text-[0.72rem] font-bold text-void transition-colors hover:border-void/70 clip-corner-sm ${
          compact ? "" : "ml-2"
        }`}
        aria-label={dict.ui.switchTo}
      >
        <span aria-hidden>⌬</span>
        {current.toUpperCase()}
      </button>
      <div className="invisible absolute right-0 top-full z-50 min-w-40 border border-void/30 bg-ruin-950/97 py-1 opacity-0 shadow-card-ruin transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <p className="px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-ash/faint">
          {dict.ui.language}
        </p>
        {locales.map((l) => (
          <Link
            key={l}
            href={swap(l)}
            className={`flex items-center justify-between px-3 py-2 text-[0.82rem] transition-colors ${
              l === current
                ? "text-void"
                : "text-ash/85 hover:bg-void/10 hover:text-void"
            }`}
          >
            {localeNames[l]}
            {l === current && <span aria-hidden>●</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}
