import { Placeholder } from "./Placeholder";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Bar({ i, className }: { i: number; className: string }) {
  return <span className={`demo-bar ${className}`} style={delay(i)} />;
}

/* Neutral shapes. They show where motion goes and say nothing about a product.
   Sizes are in cqh, so they always fit the space they get. */
const SCENES = [
  <div key="rows" className="grid h-full content-start gap-[9cqh]">
    <Bar i={0} className="h-[7cqh] w-1/3 bg-ink" />
    {["w-11/12", "w-3/4", "w-5/6", "w-2/3"].map((width, i) => (
      <div key={width} className="flex items-center gap-[7cqh]">
        <Bar i={2 + i * 2} className="size-[7cqh] rounded-full bg-line-strong" />
        <div className="flex-1">
          <Bar i={3 + i * 2} className={`h-[6cqh] bg-line ${width}`} />
        </div>
      </div>
    ))}
  </div>,
  <div key="columns" className="grid h-full grid-cols-3 gap-[4%]">
    {[
      ["h-1/4 bg-line", "h-1/3 bg-line", "h-1/5 bg-line"],
      ["h-1/3 bg-line", "h-1/4 bg-ink"],
      ["h-1/5 bg-line", "h-1/4 bg-line-strong", "h-1/4 bg-line"],
    ].map((column, c) => (
      <div key={c} className="flex h-full flex-col gap-[6%]">
        {column.map((block, r) => (
          <Bar key={r} i={c * 2 + r * 3} className={`w-full rounded-md ${block}`} />
        ))}
      </div>
    ))}
  </div>,
  <div key="split" className="grid h-full grid-cols-[1fr_2fr] gap-[6%]">
    <div className="grid content-start gap-[7cqh] border-r border-line pr-[12%]">
      <Bar i={0} className="h-[6cqh] w-3/4 bg-line-strong" />
      <Bar i={1} className="h-[6cqh] w-full bg-line" />
      <Bar i={2} className="h-[6cqh] w-2/3 bg-line" />
    </div>
    <div className="grid content-start gap-[6cqh]">
      <Bar i={3} className="h-[40cqh] w-full rounded-md bg-line" />
      <Bar i={5} className="h-[6cqh] w-11/12 bg-line" />
      <Bar i={6} className="h-[6cqh] w-3/4 bg-line" />
      <Bar i={8} className="h-[10cqh] w-1/4 rounded-full bg-ink" />
    </div>
  </div>,
];

/**
 * Stands in for a product animation. It plays once when a surrounding <Reveal>
 * scrolls into view, or when a surrounding element gets data-active="true".
 */
export function DemoPlaceholder({
  scene,
  children,
}: {
  scene: number;
  /** What the real animation should show. */
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col p-[5%]">
      <div className="min-h-0 flex-1 overflow-hidden [container-type:size]" aria-hidden="true">
        {SCENES[scene % SCENES.length]}
      </div>
      <Placeholder className="pt-3">{children}</Placeholder>
    </div>
  );
}
