import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, getDictionary, defaultLocale } from "@/lib/i18n";
import { getPage } from "@/lib/content";
import { loadMdx } from "@/lib/mdx";
import { gameInfo, steamUrl, absoluteUrl, basePath } from "@/lib/site";
import { PageCard } from "@/components/PageCard";
import { childrenOf, pagesByCategory } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const page = getPage("/")!;
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: absoluteUrl(`/${params.locale}/`) },
  };
}

export default async function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const dict = getDictionary(locale);
  const page = getPage("/")!;
  const Body = await loadMdx(locale, "home");

  const videoGameJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: gameInfo.name,
    url: steamUrl(),
    image: absoluteUrl("/images/hero-bg.jpg"),
    datePublished: gameInfo.releaseDate,
    genre: gameInfo.genres,
    gamePlatform: gameInfo.platforms,
    playMode: ["SinglePlayer", "CoOp"],
    inLanguage: gameInfo.languages,
    publisher: { "@type": "Organization", name: "Loot Enthusiast" },
    offers: {
      "@type": "Offer",
      price: "7.99",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: steamUrl(),
    },
  };

  const featured = [
    ...childrenOf("/guide"),
    ...pagesByCategory("Class Builds"),
    ...pagesByCategory("Resources"),
  ].slice(0, 6);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGameJsonLd) }}
      />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-toxic/20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${basePath}/images/hero-bg.jpg')` }}
          role="img"
          aria-label="Ruins of Dawn key art — cyber ruins at dawn"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,8,10,0.62) 0%, rgba(5,8,10,0.55) 45%, rgba(5,8,10,0.96) 100%)",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-ruin-grid opacity-30" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
          <p className="mb-5 font-mono text-[0.7rem] tracking-[0.3em] text-toxic animate-flicker sm:text-xs">
            {dict.home.heroTag}
          </p>
          <h1
            className="glitch font-display text-4xl font-black leading-[1.05] tracking-wide text-e2f0e5 sm:text-6xl lg:text-7xl"
            data-text="RUINS OF DAWN"
          >
            RUINS OF DAWN
          </h1>
          <p className="mt-3 font-heading text-lg font-semibold uppercase tracking-[0.25em] text-ember text-glow-ember sm:text-2xl">
            {dict.categories["Game Basics"]} // ARPG Loot Archives
          </p>
          <p className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-ash sm:text-base">
            {dict.home.heroSubtitle}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href={`/${locale}/guide`}
              className="border border-toxic/60 bg-toxic/15 px-7 py-3.5 font-heading text-sm font-bold uppercase tracking-[0.15em] text-toxic shadow-neon-toxic transition-all hover:bg-toxic/25 clip-corner"
            >
              {dict.home.ctaPrimary} »
            </Link>
            <Link
              href={`/${locale}/review`}
              className="border border-ash/30 bg-ruin-950/60 px-7 py-3.5 font-heading text-sm font-bold uppercase tracking-[0.15em] text-ash transition-all hover:border-ember/60 hover:text-ember clip-corner"
            >
              {dict.home.ctaSecondary}
            </Link>
          </div>

          {/* meta ticker */}
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-toxic/15 pt-5 font-mono text-[0.7rem] tracking-wider text-ash/dim">
            <span className="text-toxic/80">▣ {dict.home.metaLabel}</span>
            <span>RELEASE: <span className="text-ash">{gameInfo.releaseDateDisplay}</span></span>
            <span>PRICE: <span className="text-ember">{gameInfo.price}</span></span>
            <span>PLATFORM: <span className="text-ash">{gameInfo.platforms.join(", ")}</span></span>
            <span>MODES: <span className="text-ash">{gameInfo.players}</span></span>
          </div>
        </div>
      </section>

      {/* ── FEATURED GUIDES ──────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-heading text-xl font-bold uppercase tracking-[0.12em] text-e2f0e5 sm:text-2xl">
            <span className="mr-2 font-mono text-toxic">//</span>Featured Archives
          </h2>
          <Link
            href={`/${locale}/guide`}
            className="font-mono text-[0.72rem] tracking-wider text-toxic/80 transition-colors hover:text-toxic"
          >
            ALL GUIDES »
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((entry) => (
            <PageCard
              key={entry.slug}
              page={entry}
              locale={locale}
              categoryLabel={dict.categories[entry.category]}
            />
          ))}
        </div>
      </section>

      {/* ── MDX CONTENT (components auto-injected) ───────────── */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <div className="mdx-prose">
          <Body />
        </div>
      </section>
    </>
  );
}
