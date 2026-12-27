/** Marks content that still has to be supplied. See src/lib/products.ts. */
export function Placeholder({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={`placeholder block ${className}`}>Placeholder: {children}</span>;
}
