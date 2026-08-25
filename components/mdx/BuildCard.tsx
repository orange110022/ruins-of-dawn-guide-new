import { Badge } from "@/components/mdx/Badge";

export interface BuildCardProps {
  name: string;
  tier: "S" | "A" | "B" | "C";
  role: string;
  difficulty: string;
  summary: string;
  highlights: string[];
}

export function BuildCard({
  name,
  tier,
  role,
  difficulty,
  summary,
  highlights,
}: BuildCardProps) {
  const tierTone =
    tier === "S" ? "legendary" : tier === "A" ? "rare" : tier === "B" ? "magic" : "common";
  return (
    <div className="my-6 panel-corner border border-toxic/15 bg-ruin-900/70 p-5">
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <span
          className={`font-display text-2xl font-black leading-none ${
            tier === "S"
              ? "text-ember text-glow-ember"
              : tier === "A"
                ? "text-toxic text-glow-toxic"
                : tier === "B"
                  ? "text-void text-glow-void"
                  : "text-ash"
          }`}
        >
          {tier}
        </span>
        <h4 className="font-heading text-lg font-bold text-e2f0e5 uppercase tracking-wide">
          {name}
        </h4>
        <Badge tone={tierTone as never}>Tier {tier}</Badge>
      </div>
      <div className="mb-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[0.7rem] uppercase tracking-wider text-ash/dim">
        <span>ROLE: <span className="text-ash">{role}</span></span>
        <span>DIFFICULTY: <span className="text-ash">{difficulty}</span></span>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-ash/85">{summary}</p>
      <ul className="space-y-1.5">
        {highlights.map((h, i) => (
          <li key={i} className="flex gap-2 text-[0.82rem] text-ash/75">
            <span className="text-toxic/70 shrink-0" aria-hidden>»</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
