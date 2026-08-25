import type { Metadata } from "next";
import { GuideView, guideMetadata } from "@/components/GuideView";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return guideMetadata(params.locale, "/guide");
}

export default function GuideHubPage({
  params,
}: {
  params: { locale: string };
}) {
  return (
    <GuideView locale={params.locale} path="/guide" hub />
  );
}
