import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Orbitron, Chakra_Petch, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import {
  locales,
  defaultLocale,
  isLocale,
  getDictionary,
} from "@/lib/i18n";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteUrl, basePath, gameInfo } from "@/lib/site";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-chakra",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#05080a",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : defaultLocale;
  return {
    metadataBase: new URL(siteUrl + basePath),
    title: {
      default:
        "Ruins of Dawn Guide — Wiki, Walkthroughs & Build Database",
      template: "%s | Ruins of Dawn Guide",
    },
    description:
      "Complete community guide for Ruins of Dawn: beginner tips, forging, rune crafting, legendary gear farming, class builds, rift invasion bosses and resource farming for the loot-driven isometric ARPG.",
    keywords: [
      "ruins of dawn",
      "ruins of dawn guide",
      "ruins of dawn wiki",
      "ruins of dawn builds",
      "ruins of dawn forging",
    ],
    alternates: {
      canonical: `${siteUrl}${basePath}/${locale}/`,
      languages: {
        en: `${siteUrl}${basePath}/en/`,
        es: `${siteUrl}${basePath}/es/`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Ruins of Dawn Guide",
      title: "Ruins of Dawn Guide — Wiki, Walkthroughs & Build Database",
      description:
        "Beginner tips, forging, runes, legendary gear farming, builds and boss guides for the loot-driven ARPG Ruins of Dawn.",
      images: [`${siteUrl}${basePath}/images/hero-bg.jpg`],
      locale: locale === "es" ? "es_ES" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: "Ruins of Dawn Guide",
      description:
        "Community wiki, walkthroughs and build database for the ARPG Ruins of Dawn.",
      images: [`${siteUrl}${basePath}/images/hero-bg.jpg`],
    },
    other: {
      "game:steam_appid": String(gameInfo.steamAppId),
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) {
    notFound();
  }
  const dict = getDictionary(params.locale);

  return (
    <html
      lang={params.locale}
      className={`${orbitron.variable} ${chakra.variable} ${jetbrains.variable}`}
    >
      <body className="scanlines bg-ruin-950 bg-noise min-h-screen antialiased">
        {/* fixed atmosphere layers */}
        <div className="pointer-events-none fixed inset-0 bg-ruin-grid opacity-60" aria-hidden />
        <div className="scanbeam" aria-hidden />
        {/* vignette */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(138,255,60,0.055), transparent 55%), radial-gradient(ellipse at 50% 110%, rgba(178,107,255,0.045), transparent 55%)",
          }}
          aria-hidden
        />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Header locale={params.locale} dict={dict} />
          <main className="flex-1">{children}</main>
          <Footer locale={params.locale} dict={dict} />
        </div>
      </body>
    </html>
  );
}
