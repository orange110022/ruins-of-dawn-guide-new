export interface FaqItem {
  q: string;
  a: string;
}

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="my-6 space-y-2.5">
      {items.map((item, i) => (
        <details
          key={i}
          className="group border border-toxic/15 bg-ruin-900/70 clip-corner-sm"
        >
          <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 select-none [&::-webkit-details-marker]:hidden">
            <span className="font-mono text-xs text-toxic/70 shrink-0">
              [{String(i + 1).padStart(2, "0")}]
            </span>
            <span className="flex-1 text-sm font-semibold text-ash group-open:text-toxic transition-colors">
              {item.q}
            </span>
            <span
              className="font-mono text-toxic shrink-0 transition-transform duration-200 group-open:rotate-90"
              aria-hidden
            >
              ▸
            </span>
          </summary>
          <div className="px-4 pb-4 pt-0.5 text-sm leading-relaxed text-ash/80 border-t border-toxic/10 mx-4 pb-3">
            <div className="pt-3">{item.a}</div>
          </div>
        </details>
      ))}
    </div>
  );
}
