export interface DropRow {
  source: string;
  location: string;
  drops: string;
  rate: string;
  note?: string;
}

export function DropTable({
  caption,
  rows,
}: {
  caption: string;
  rows: DropRow[];
}) {
  return (
    <figure className="my-6">
      <figcaption className="mb-2 font-heading text-xs font-bold uppercase tracking-[0.18em] text-ember">
        ▼ {caption}
      </figcaption>
      <div className="overflow-x-auto border border-toxic/15">
        <table className="w-full border-collapse text-[0.85rem]">
          <thead>
            <tr>
              {["Source", "Location", "Drops", "Rate"].map((h) => (
                <th
                  key={h}
                  className="whitespace-nowrap border border-toxic/20 bg-toxic/7 px-3 py-2 text-left font-heading text-[0.7rem] font-bold uppercase tracking-[0.1em] text-toxic"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                className={i % 2 === 0 ? "bg-ruin-900/60" : "bg-ruin-900/30"}
              >
                <td className="border border-toxic/10 px-3 py-2 font-semibold text-e2f0e5">
                  {row.source}
                </td>
                <td className="border border-toxic/10 px-3 py-2 text-ash/85">
                  {row.location}
                </td>
                <td className="border border-toxic/10 px-3 py-2 text-ash/85">
                  {row.drops}
                </td>
                <td className="border border-toxic/10 px-3 py-2 font-mono text-ember">
                  {row.rate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
