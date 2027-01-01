/** Hairline rows: a short title on the left, one or two sentences on the right. */
export function TextRows({
  rows,
  numbered = false,
}: {
  rows: { title: string; body: string }[];
  /** Only for steps that happen in order. */
  numbered?: boolean;
}) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="rows">
      {rows.map((row, i) => (
        <li key={row.title}>
          <div className="row">
            <h3 className="flex gap-3 text-[17px]">
              {numbered && (
                <span aria-hidden="true" className="text-ink-3 tabular-nums">
                  {i + 1}
                </span>
              )}
              {row.title}
            </h3>
            <p className="max-w-[60ch] text-ink-2">{row.body}</p>
          </div>
        </li>
      ))}
    </List>
  );
}
