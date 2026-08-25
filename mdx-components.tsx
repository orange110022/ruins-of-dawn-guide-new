import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import Link from "next/link";
import { Callout } from "@/components/mdx/Callout";
import { Faq } from "@/components/mdx/Faq";
import { KeyTakeaways } from "@/components/mdx/KeyTakeaways";
import { StatGrid } from "@/components/mdx/StatGrid";
import { Badge } from "@/components/mdx/Badge";
import { BuildCard } from "@/components/mdx/BuildCard";
import { DropTable } from "@/components/mdx/DropTable";

/**
 * Root-level MDX component mapping (Next.js App Router convention).
 * These components are injected into every MDX file automatically,
 * so MDX content can use <Callout>, <Faq>, <KeyTakeaways>, <StatGrid>,
 * <Badge>, <BuildCard> and <DropTable> out of the box.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Callout,
    Faq,
    KeyTakeaways,
    StatGrid,
    Badge,
    BuildCard,
    DropTable,
    a: ({
      href,
      children,
    }: {
      href?: string;
      children?: ReactNode;
    }) => {
      const external = /^https?:\/\//.test(href ?? "");
      if (external) {
        return (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        );
      }
      return <Link href={href ?? "/"}>{children}</Link>;
    },
    ...components,
  };
}
