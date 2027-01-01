// Feature grid — 6 features in 3-column grid, lucide icons
function FeatureGrid() {
  const features = [
    { icon: 'sparkles', title: 'Frontier reasoning', body: 'A single model tuned for clarity. No mode-switches, no toolbelts to assemble.' },
    { icon: 'workflow', title: 'Composable agents', body: 'Compose research, analysis, and action flows from primitives your team can read.' },
    { icon: 'shield-check', title: 'Enterprise-ready', body: 'SOC 2 Type II, EU residency, BYOK encryption, audit logs out of the box.' },
    { icon: 'plug', title: 'Plugs into your stack', body: 'First-party connectors for Slack, GitHub, Linear, Notion, Drive, and Postgres.' },
    { icon: 'gauge', title: 'Calibrated by default', body: 'Calibrated confidence on every output. Know when to trust, know when to verify.' },
    { icon: 'route', title: 'Routed, not rationed', body: 'Smart routing across model tiers. Pay for the intelligence each request actually needs.' },
  ];

  return (
    <section className="section">
      <div className="container">
        <div style={{ maxWidth: 720 }}>
          <div className="eyebrow">CAPABILITIES</div>
          <h2 className="h2" style={{ marginTop: 12 }}>Built for the work that decides outcomes.</h2>
          <p className="lead" style={{ marginTop: 16 }}>Six primitives. Composed however your team needs them.</p>
        </div>
        <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {features.map(f => (
            <div key={f.title} style={{
              background: '#fff', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)',
              padding: 28, transition: 'box-shadow 160ms, border-color 160ms'
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.borderColor = '#CBD5E1'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--border)'; }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: 'var(--bg-surface)', color: 'var(--fg-1)',
                border: '1px solid var(--border)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <i data-lucide={f.icon} style={{ width: 22, height: 22 }}></i>
              </div>
              <h3 className="h3" style={{ marginTop: 18, fontSize: 19 }}>{f.title}</h3>
              <p style={{ marginTop: 8, fontSize: 14, color: 'var(--fg-2)', lineHeight: 1.6 }}>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.FeatureGrid = FeatureGrid;
