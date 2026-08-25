import type { Metadata } from "next";
import { GuideView, guideMetadata } from "@/components/GuideView";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return guideMetadata(params.locale, "/gear/legendary-gear");
}

export default function LegendaryGearPage({
  params,
}: {
  params: { locale: string };
}) {
  return <GuideView locale={params.locale} path="/gear/legendary-gear" />;
}
