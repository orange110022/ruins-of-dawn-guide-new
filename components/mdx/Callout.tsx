import type { ReactNode } from "react";

const tones = {
  info: {
    border: "border-void/40",
    bg: "bg-void/5",
    title: "text-void",
    icon: "◈",
    label: "INTEL",
  },
  tip: {
    border: "border-toxic/40",
    bg: "bg-toxic/5",
    title: "text-toxic",
    icon: "▶",
    label: "TACTICAL TIP",
  },
  warning: {
    border: "border-ember/40",
    bg: "bg-ember/5",
    title: "text-ember",
    icon: "▲",
    label: "WARNING",
  },
  danger: {
    border: "border-blood/40",
    bg: "bg-blood/5",
    title: "text-blood",
    icon: "✖",
    label: "HAZARD",
  },
} as const;

export type CalloutTone = keyof typeof tones;

export function Callout({
  type = "tip",
  title,
  children,
}: {
  type?: CalloutTone;
  title?: string;
  children: ReactNode;
}) {
  const tone = tones[type] ?? tones.tip;
  return (
    <div
      className={`my-6 border-l-2 ${tone.border} ${tone.bg} px-4 py-3 sm:px-5 sm:py-4`}
    >
      <p
        className={`font-heading text-xs font-bold tracking-[0.18em] uppercase ${tone.title} mb-1.5`}
      >
        <span className="mr-2" aria-hidden>
          {tone.icon}
        </span>
        {title ?? tone.label}
      </p>
      <div className="text-sm leading-relaxed text-ash">{children}</div>
    </div>
  );
}
