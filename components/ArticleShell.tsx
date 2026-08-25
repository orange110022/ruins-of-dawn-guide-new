import Link from "next/link";
import type { ReactNode } from "react";
import type { PageEntry } from "@/lib/content";
import { getPage } from "@/lib/content";
import type { Locale, Dict } from "@/lib/i18n";
import type { ComponentType } from "react";

const accentText = {
  toxic: "text-toxic text-glow-toxic",
  ember: "text-ember text-glow-ember",
  blood: "text-blood text-glow-blood",
  void: "text-void text-glow-void",
} as const;

interface ArticleShellProps {
  page: PageEntry;
  locale: Locale;
  dict: Dict;
  body: ComponentType<{ components?: Record<string, unknown> }>;
  children?: ReactNode;
}

export function ArticleShell({
  page,
  locale,
  dict,
  body: Body,
  children,
}: ArticleShellProps) {
  const parent = page.parentPath ? getPage(page.parentPath) : undefined;
  const p = (path: string) => `/${locale}${path === "/" ? "" : path}`;
  const categoryLabel = dict.categories[page.category] ?? page.category;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[0.7rem] tracking-wider text-ash/dim"
      >
        <Link href={p("/")} className="transition-colors hover:text-toxic">
          {dict.ui.breadcrumbHome}
        </Link>
        {parent && (
          <>
            <span className="text-toxic/50" aria-hidden>/</span>
            <Link
              href={p(parent.path)}
              className="transition-colors hover:text-toxic"
            >
              {parent.shortTitle}
            </Link>
          </>
        )}
        <span className="text-toxic/50" aria-hidden>/</span>
        <span className="text-ash">{page.shortTitle}</span>
      </nav>

      {/* Title block */}
      <header className="mb-10">
        <p
          className={`mb-3 font-heading text-xs font-bold uppercase tracking-[0.25em] ${accentText[page.accent]}`}
        >
          <span className="mr-2" aria-hidden>
            //
          </span>
          {categoryLabel}
        </p>
        <h1 className="glitch font-heading text-2xl font-bold leading-tight tracking-wide text-e2f0e5 sm:text-4xl" data-text={page.shortTitle}>
          {page.shortTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-ash/80">
          {page.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-toxic/10 pt-4 font-mono text-[0.68rem] tracking-wider text-ash/faint">
          <span className="text-toxic/80">
            ▣ {dict.ui.lastUpdated.toUpperCase()}: {page.updated}
          </span>
          <span>
            ▤ {page.keywords.slice(0, 2).join(" · ").toUpperCase()}
          </span>
        </div>
      </header>

      {children}

      {/* MDX body (components auto-injected via root mdx-components.tsx) */}
      <div className="mdx-prose">
        <Body />
      </div>

      {/* Back to hub */}
      {parent && (
        <div className="mt-14 border-t border-toxic/15 pt-6">
          <Link
            href={p(parent.path)}
            className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.15em] text-toxic/80 transition-colors hover:text-toxic"
          >
            <span aria-hidden>←</span> {dict.ui.backToHub}: {parent.shortTitle}
          </Link>
        </div>
      )}
    </article>
  );
}
