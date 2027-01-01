/** A plain window on a grey field. Holds a screenshot or an animation. */
export function Window({ children }: { children: React.ReactNode }) {
  return (
    <div className="frame">
      <div className="window">
        <div className="window-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        {children}
      </div>
    </div>
  );
}
