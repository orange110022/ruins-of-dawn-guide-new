import type { Metadata } from "next";
import { GuideView, guideMetadata } from "@/components/GuideView";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return guideMetadata(params.locale, "/resources/ruin-gems");
}

export default function RuinGemsPage({
  params,
}: {
  params: { locale: string };
}) {
  return <GuideView locale={params.locale} path="/resources/ruin-gems" />;
}
