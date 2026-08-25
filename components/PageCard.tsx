import Link from "next/link";
import type { PageEntry } from "@/lib/content";

const accents = {
  toxic: {
    border: "border-toxic/20 hover:border-toxic/50",
    title: "text-toxic",
    glow: "hover:shadow-neon-toxic",
    icon: "text-toxic",
  },
  ember: {
    border: "border-ember/20 hover:border-ember/50",
    title: "text-ember",
    glow: "hover:shadow-neon-ember",
    icon: "text-ember",
  },
  blood: {
    border: "border-blood/20 hover:border-blood/50",
    title: "text-blood",
    glow: "hover:shadow-neon-blood",
    icon: "text-blood",
  },
  void: {
    border: "border-void/20 hover:border-void/50",
    title: "text-void",
    glow: "hover:shadow-neon-void",
    icon: "text-void",
  },
} as const;

const glyphs: Record<string, string> = {
  sunrise: "☀",
  map: "⌖",
  sprout: "❖",
  hammer: "⚒",
  crown: "♛",
  backpack: "▦",
  swords: "⚔",
  skull: "☠",
  scale: "⚖",
  gem: "◈",
  diamond: "◆",
  shield: "⛨",
};

export function PageCard({
  page,
  locale,
  categoryLabel,
}: {
  page: PageEntry;
  locale: string;
  categoryLabel?: string;
}) {
  const accent = accents[page.accent];
  const href = `/${locale}${page.path === "/" ? "" : page.path}`;
  return (
    <Link
      href={href}
      className={`group block border bg-ruin-900/60 p-5 transition-all duration-200 clip-corner ${accent.border} ${accent.glow}`}
    >
      <div className="mb-2.5 flex items-center justify-between">
        <span className={`text-2xl ${accent.icon}`} aria-hidden>
          {glyphs[page.icon] ?? "◈"}
        </span>
        {categoryLabel && (
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ash/faint">
            {categoryLabel}
          </span>
        )}
      </div>
      <h3
        className={`mb-2 font-heading text-base font-bold uppercase tracking-wide transition-colors ${accent.title}`}
      >
        {page.shortTitle}
      </h3>
      <p className="text-[0.82rem] leading-relaxed text-ash/75">
        {page.description.length > 130
          ? page.description.slice(0, 130).trimEnd() + "…"
          : page.description}
      </p>
      <span
        className={`mt-3 inline-block font-mono text-[0.68rem] tracking-wider opacity-0 transition-opacity group-hover:opacity-100 ${accent.title}`}
        aria-hidden
      >
        ACCESS »
      </span>
    </Link>
  );
}
