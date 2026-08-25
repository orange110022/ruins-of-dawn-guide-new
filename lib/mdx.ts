import type { ComponentType } from "react";

interface MdxModule {
  default: ComponentType<{ components?: Record<string, unknown> }>;
}

/**
 * Loads an MDX content file for the given locale with graceful fallback
 * to the default locale (en). Content translation is incremental: any
 * page that has not been translated yet renders the English original.
 */
export async function loadMdx(
  locale: string,
  contentPath: string
): Promise<ComponentType<{ components?: Record<string, unknown> }>> {
  try {
    const mod = (await import(
      /* webpackInclude: /\.mdx$/ */
      `../content/${locale}/${contentPath}.mdx`
    )) as MdxModule;
    return mod.default;
  } catch {
    const mod = (await import(
      /* webpackInclude: /\.mdx$/ */
      `../content/en/${contentPath}.mdx`
    )) as MdxModule;
    return mod.default;
  }
}
