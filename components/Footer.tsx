import Link from "next/link";
import type { Locale, Dict } from "@/lib/i18n";
import { getPage, pages } from "@/lib/content";
import { gameInfo, steamUrl } from "@/lib/site";

export function Footer({ locale, dict }: { locale: Locale; dict: Dict }) {
  const p = (path: string) => `/${locale}${path === "/" ? "" : path}`;
  const year = 2026;

  const columns: { title: string; links: { href: string; label: string }[] }[] =
    [
      {
        title: dict.nav.guide,
        links: [
          { href: "/guide", label: `${dict.nav.guide} Hub` },
          { href: "/guide/beginner-tips", label: dict.dropdown.beginner },
          { href: "/guide/forging", label: dict.dropdown.forging },
          { href: "/guide/rune-crafting", label: dict.dropdown.runes },
          { href: "/guide/rift-invasion-bosses", label: dict.dropdown.riftBosses },
        ],
      },
      {
        title: dict.nav.builds,
        links: [
          { href: "/builds", label: dict.dropdown.bestBuilds },
          { href: "/builds/warrior-endgame", label: dict.dropdown.warriorEndgame },
          { href: "/gear/legendary-gear", label: dict.dropdown.legendaryGear },
        ],
      },
      {
        title: dict.nav.resources,
        links: [
          { href: "/resources", label: `${dict.nav.resources} Hub` },
          { href: "/resources/ruin-gems", label: dict.dropdown.ruinGems },
          { href: "/review", label: dict.nav.review },
        ],
      },
    ];

  return (
    <footer className="relative mt-20 border-t border-toxic/20 bg-ruin-900/50">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-toxic/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center border border-toxic/50 bg-toxic/10 clip-corner-sm">
                <span className="font-display text-xs font-black text-toxic">R</span>
              </span>
              <span className="font-display text-sm font-black tracking-[0.12em] text-e2f0e5">
                RUINS OF DAWN
              </span>
            </div>
            <p className="mb-4 text-[0.8rem] leading-relaxed text-ash/dim">
              {dict.ui.disclaimer}
            </p>
            <a
              href={steamUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-toxic/35 bg-toxic/8 px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-toxic transition-all hover:bg-toxic/15 hover:shadow-neon-toxic clip-corner-sm"
            >
              {dict.ui.viewOnSteam} ↗
            </a>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-3 font-heading text-xs font-bold uppercase tracking-[0.2em] text-toxic/80">
                {col.title}
              </p>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={p(link.href)}
                      className="text-[0.82rem] text-ash/75 transition-colors hover:text-toxic"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-toxic/10 pt-6 font-mono text-[0.65rem] tracking-wider text-ash/faint sm:flex-row sm:items-center">
          <span>
            © {year} DAWN BEACON // COMMUNITY ARCHIVE — {pages.length - 1}+{" "}
            PAGES INDEXED
          </span>
          <span className="flex items-center gap-4">
            <span>
              DEV: <span className="text-ash/dim">{gameInfo.developer}</span>
            </span>
            <span className="animate-pulseGlow text-toxic/70" aria-hidden>
              ● ONLINE
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
