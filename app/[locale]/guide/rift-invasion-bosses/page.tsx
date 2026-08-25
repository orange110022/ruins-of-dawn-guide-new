import type { Metadata } from "next";
import { GuideView, guideMetadata } from "@/components/GuideView";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return guideMetadata(params.locale, "/guide/rift-invasion-bosses");
}

export default function RiftInvasionBossesPage({
  params,
}: {
  params: { locale: string };
}) {
  return <GuideView locale={params.locale} path="/guide/rift-invasion-bosses" />;
}
