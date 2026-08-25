import type { Metadata } from "next";
import { GuideView, guideMetadata } from "@/components/GuideView";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return guideMetadata(params.locale, "/builds/warrior-endgame");
}

export default function WarriorEndgamePage({
  params,
}: {
  params: { locale: string };
}) {
  return <GuideView locale={params.locale} path="/builds/warrior-endgame" />;
}
