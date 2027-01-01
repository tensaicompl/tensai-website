// Pricing snapshot — three tiers
function Pricing() {
  const tiers = [
    {
      name: 'Starter', price: '$0', sub: 'For individuals exploring.',
      features: ['100 runs / month', 'Single workspace', 'Community support'],
      cta: 'Start free', highlight: false
    },
    {
      name: 'Team', price: '$24', sub: 'per seat / month, billed annually.',
      features: ['Unlimited runs', 'Shared threads & agents', 'Connectors (Slack, Linear, GitHub)', 'Priority support'],
      cta: 'Start a team trial', highlight: true
    },
    {
      name: 'Enterprise', price: 'Custom', sub: 'For org-wide rollouts.',
      features: ['SSO + SCIM', 'Audit logs & DLP', 'BYOK & EU residency', 'Dedicated success engineer'],
      cta: 'Talk to sales', highlight: false
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
          <div className="eyebrow">PRICING</div>
          <h2 className="h2" style={{ marginTop: 12 }}>Predictable. Per seat.</h2>
          <p className="lead" style={{ marginTop: 14 }}>Pay for the team, not the tokens. Routing handles the rest.</p>
        </div>
        <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
          {tiers.map(t => (
            <div key={t.name} style={{
              background: t.highlight ? 'var(--color-midnight)' : '#fff',
              color: t.highlight ? 'var(--fg-on-dark)' : 'var(--fg-1)',
              border: t.highlight ? '0' : '1px solid var(--border)',
              borderRadius: 'var(--radius-xl)', padding: 28,
              boxShadow: t.highlight ? '0 24px 60px rgba(15,23,42,0.20), 0 8px 20px rgba(109,40,217,0.18)' : 'var(--shadow-sm)',
              position: 'relative'
            }}>
              {t.highlight && (
                <div style={{ position:'absolute', top: -12, right: 24, background: '#fff', color: 'var(--color-midnight)', padding: '4px 12px', borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: '0.06em' }}>POPULAR</div>
              )}
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20 }}>{t.name}</div>
              <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 48, letterSpacing: '-0.02em' }}>{t.price}</span>
              </div>
              <div style={{ fontSize: 13, color: t.highlight ? 'var(--fg-sub-dark)' : 'var(--fg-3)', marginTop: 4 }}>{t.sub}</div>
              <ul style={{ listStyle:'none', padding: 0, marginTop: 22, display:'flex', flexDirection:'column', gap: 10 }}>
                {t.features.map(f => (
                  <li key={f} style={{ display:'flex', gap: 10, alignItems:'flex-start', fontSize: 14, color: t.highlight ? 'var(--fg-on-dark)' : 'var(--fg-2)' }}>
                    <span style={{ color: t.highlight ? 'var(--fg-on-dark)' : 'var(--fg-1)', marginTop: 1 }}>
                      <i data-lucide="check" style={{ width: 16, height: 16 }}></i>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <button className={t.highlight ? 'btn primary' : 'btn outline'} style={{ marginTop: 26, width: '100%' }}>{t.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Pricing = Pricing;
