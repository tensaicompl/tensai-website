export default function Hero() {
  return (
    <section style={{ padding: '64px 32px 96px' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 64, alignItems: 'center' }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: 76, letterSpacing: '-0.025em', lineHeight: 1.05,
            margin: 0, color: 'var(--color-midnight)'
          }}>
            One brushstroke.<br/>One system.
          </h1>
          <p style={{ fontSize: 20, lineHeight: 1.55, color: 'var(--fg-2)', margin: '24px 0 0', maxWidth: 520 }}>
            Replace this with your real headline copy. Keep it short. Confident. Two sentences max.
          </p>
          <div style={{ marginTop: 36, display: 'flex', gap: 12 }}>
            <button className="btn-primary">Start a project</button>
            <button className="btn-outline">Talk to sales</button>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img src="/icon-black.svg" alt="" style={{ width: 520, height: 520, objectFit: 'contain' }} />
        </div>
      </div>
    </section>
  );
}
