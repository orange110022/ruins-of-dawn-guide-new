import Link from "next/link";
import { getDictionary, defaultLocale } from "@/lib/i18n";

export default function NotFound() {
  const dict = getDictionary(defaultLocale);
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="mb-4 font-mono text-[0.7rem] tracking-[0.3em] text-blood animate-flicker">
        ⚠ CRITICAL FAULT DETECTED
      </p>
      <h1
        className="glitch font-display text-4xl font-black tracking-wide text-e2f0e5 sm:text-5xl"
        data-text="404"
      >
        404
      </h1>
      <p className="mt-4 font-heading text-lg font-semibold uppercase tracking-[0.15em] text-blood text-glow-blood">
        {dict.ui.notFoundTitle}
      </p>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ash/75">
        {dict.ui.notFoundBody}
      </p>
      <Link
        href="/en"
        className="mt-8 border border-toxic/60 bg-toxic/15 px-7 py-3 font-heading text-sm font-bold uppercase tracking-[0.15em] text-toxic shadow-neon-toxic transition-all hover:bg-toxic/25 clip-corner"
      >
        {dict.ui.notFoundCta}
      </Link>
    </div>
  );
}
