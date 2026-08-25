const badgeTones = {
  common: "border-ash/30 text-ash/80 bg-ash/5",
  magic: "border-void/50 text-void bg-void/10",
  rare: "border-toxic/50 text-toxic bg-toxic/10",
  legendary: "border-ember/60 text-ember bg-ember/10",
  mythic: "border-blood/60 text-blood bg-blood/10",
  s: "border-toxic/60 text-toxic bg-toxic/10",
  a: "border-ember/60 text-ember bg-ember/10",
  b: "border-void/50 text-void bg-void/10",
  c: "border-ash/40 text-ash/80 bg-ash/5",
} as const;

export type BadgeTone = keyof typeof badgeTones;

export function Badge({
  tone = "rare",
  children,
}: {
  tone?: BadgeTone;
  children: React.ReactNode;
}) {
  const cls = badgeTones[tone] ?? badgeTones.rare;
  return (
    <span
      className={`inline-block border px-2 py-0.5 font-mono text-[0.68rem] font-bold uppercase tracking-wider ${cls}`}
    >
      {children}
    </span>
  );
}
