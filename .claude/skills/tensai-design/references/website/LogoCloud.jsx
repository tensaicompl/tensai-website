// Customer logo cloud — placeholder wordmarks since no real customers provided
function LogoCloud() {
  const customers = ['Northwind', 'Tessellate', 'Halcyon', 'Argosy', 'Meridian', 'Lumen Labs'];
  return (
    <section style={{ padding: '48px 32px', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 48, justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ fontSize: 12, fontWeight: 600, textTransform:'uppercase', letterSpacing: '0.14em', color: 'var(--fg-3)' }}>
          Teams shipping with TensAI
        </div>
        <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', opacity: 0.65 }}>
          {customers.map(c => (
            <div key={c} style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, letterSpacing: '-0.01em', color: 'var(--fg-2)' }}>{c}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.LogoCloud = LogoCloud;
