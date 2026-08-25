export interface StatItem {
  label: string;
  value: string;
  note?: string;
}

export function StatGrid({ items }: { items: StatItem[] }) {
  return (
    <div className="my-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
      {items.map((item, i) => (
        <div
          key={i}
          className="border border-toxic/15 bg-ruin-900/70 p-3.5 sm:p-4 clip-corner-sm"
        >
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ash/faint mb-1.5">
            {item.label}
          </p>
          <p className="font-display text-lg sm:text-xl font-bold text-toxic text-glow-toxic leading-tight">
            {item.value}
          </p>
          {item.note && (
            <p className="mt-1 text-[0.7rem] leading-snug text-ash/dim">
              {item.note}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
