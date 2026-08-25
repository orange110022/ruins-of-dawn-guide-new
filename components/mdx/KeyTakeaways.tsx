export function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <aside className="my-7 panel-corner border border-toxic/25 bg-gradient-to-br from-toxic/8 via-ruin-900 to-ruin-900 p-5 sm:p-6">
      <p className="font-heading mb-4 text-sm font-bold tracking-[0.22em] text-toxic uppercase text-glow-toxic">
        ⚡ Key Takeaways
      </p>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-ash">
            <span
              className="mt-0.5 shrink-0 font-mono text-xs text-toxic/60"
              aria-hidden
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
