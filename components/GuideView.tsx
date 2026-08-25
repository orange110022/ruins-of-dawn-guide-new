import { notFound } from "next/navigation";
import { isLocale, getDictionary, type Locale } from "@/lib/i18n";
import { getPage, childrenOf, type PageEntry } from "@/lib/content";
import { loadMdx } from "@/lib/mdx";
import { ArticleShell } from "@/components/ArticleShell";
import { PageCard } from "@/components/PageCard";

interface GuideViewProps {
  locale: string;
  /** route path from content manifest, e.g. "/guide/forging" */
  path: string;
  /** when true, renders a grid of child pages (hub behavior) */
  hub?: boolean;
  /** additional children rendered between header and MDX body */
  children?: React.ReactNode;
}

export async function GuideView({
  locale: rawLocale,
  path,
  hub = false,
  children,
}: GuideViewProps) {
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const page: PageEntry | undefined = getPage(path);
  if (!page) notFound();

  const Body = await loadMdx(locale, page.contentPath);
  const childPages = hub ? childrenOf(path) : [];

  return (
    <ArticleShell page={page} locale={locale} dict={dict} body={Body}>
      {children}
      {hub && childPages.length > 0 && (
        <section className="mb-12">
          <p className="mb-4 font-heading text-sm font-bold uppercase tracking-[0.2em] text-toxic/80">
            <span className="mr-2 font-mono" aria-hidden>
              //
            </span>
            {dict.categories[page.category] ?? page.category} — Index
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {childPages.map((entry) => (
              <PageCard
                key={entry.slug}
                page={entry}
                locale={locale}
                categoryLabel={dict.categories[entry.category]}
              />
            ))}
          </div>
        </section>
      )}
    </ArticleShell>
  );
}

/** Shared generateMetadata helper for guide pages */
export function guideMetadata(locale: string, path: string) {
  const page = getPage(path);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: `/${locale}${path}` },
    openGraph: {
      type: "article" as const,
      title: page.title,
      description: page.description,
    },
  };
}
