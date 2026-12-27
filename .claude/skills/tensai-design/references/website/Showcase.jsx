// Showcase — dark section with a faked product UI preview to the right
function Showcase() {
  return (
    <section className="section dark" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* big faint enso watermark */}
      <img src="../../assets/logos/icon-black.svg" alt="" style={{
        position: 'absolute', right: -120, top: -80, width: 720, opacity: 0.08, pointerEvents: 'none',
        filter: 'invert(1)'
      }} />
      <div className="container" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 64, alignItems: 'center' }}>
        <div>
          <div className="eyebrow">THE WORKSPACE</div>
          <h2 className="h2" style={{ marginTop: 12, color: 'var(--fg-on-dark)' }}>
            A surface that gets out of the way.
          </h2>
          <p className="lead" style={{ marginTop: 16 }}>
            Threads, files, agents, and decisions live in one place. Run a model, branch a draft, ship the result — without ever changing tools.
          </p>
          <ul style={{ marginTop: 28, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              'Branching threads with shareable links',
              'Inline reviewer comments on any output',
              'Run history with full reproducibility'
            ].map(item => (
              <li key={item} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', color: 'var(--fg-on-dark)', fontSize: 15 }}>
                <span style={{ marginTop: 2, color: 'var(--fg-on-dark)' }}>
                  <i data-lucide="check" style={{ width: 18, height: 18 }}></i>
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 32 }}>
            <button className="btn primary">See it in action</button>
          </div>
        </div>

        {/* Faked product preview */}
        <div style={{
          background: 'var(--color-midnight-light)',
          border: '1px solid var(--color-midnight-muted)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: '0 30px 80px rgba(0,0,0,0.4), 0 8px 24px rgba(109,40,217,0.18)',
          overflow: 'hidden'
        }}>
          {/* window chrome */}
          <div style={{ height: 36, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 6, borderBottom: '1px solid var(--color-midnight-muted)' }}>
            <span style={{ width: 10, height: 10, borderRadius: 99, background: '#475569' }}></span>
            <span style={{ width: 10, height: 10, borderRadius: 99, background: '#475569' }}></span>
            <span style={{ width: 10, height: 10, borderRadius: 99, background: '#475569' }}></span>
            <div style={{ marginLeft: 16, fontSize: 12, color: 'var(--fg-sub-dark)', fontFamily: 'var(--font-mono)' }}>tensai.app / threads / pricing-v2</div>
          </div>
          {/* body */}
          <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', minHeight: 380 }}>
            <div style={{ borderRight: '1px solid var(--color-midnight-muted)', padding: 14, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                ['file-text','Pricing v2', true],
                ['file-text','Onboarding draft', false],
                ['file-text','Q4 OKRs', false],
                ['file-text','Customer brief', false],
              ].map(([icon, label, active], i) => (
                <div key={i} style={{
                  display:'flex', alignItems:'center', gap: 8,
                  padding: '8px 10px', borderRadius: 8,
                  background: active ? 'var(--color-midnight)' : 'transparent',
                  color: active ? 'var(--fg-on-dark)' : 'var(--fg-sub-dark)',
                  fontSize: 13
                }}>
                  <i data-lucide={icon} style={{ width: 14, height: 14 }}></i>
                  {label}
                </div>
              ))}
            </div>
            <div style={{ padding: 22 }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform:'uppercase', letterSpacing: '0.14em', color: 'var(--fg-sub-dark)' }}>THREAD · 28 turns</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, color: 'var(--fg-on-dark)', marginTop: 6 }}>Pricing v2 — competitive analysis</div>
              <div style={{ marginTop: 22, background: 'var(--color-midnight)', border: '1px solid var(--color-midnight-muted)', borderRadius: 12, padding: 16 }}>
                <div style={{ fontSize: 11, color: 'var(--fg-sub-dark)', marginBottom: 8 }}>TENSAI · 2:14 PM</div>
                <div style={{ fontSize: 14, color: 'var(--fg-on-dark)', lineHeight: 1.6 }}>
                  Three viable shapes. The middle tier closes 38% of the gap with Acme without cannibalizing enterprise — recommend this as the v2 anchor.
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                  <span style={{ background: 'rgba(248,250,252,0.08)', color: 'var(--fg-on-dark)', fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 999, border: '1px solid var(--color-midnight-muted)' }}>Reviewed</span>
                  <span style={{ background: 'transparent', color: 'var(--fg-sub-dark)', fontSize: 11, fontWeight: 500, padding: '4px 10px', borderRadius: 999, border: '1px solid var(--color-midnight-muted)' }}>3 sources</span>
                </div>
              </div>
              <div style={{ marginTop: 14, background: 'var(--color-midnight)', border: '1px solid var(--color-midnight-muted)', borderRadius: 999, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
                <i data-lucide="sparkles" style={{ width: 16, height: 16, color: 'var(--fg-sub-dark)' }}></i>
                <div style={{ flex: 1, fontSize: 13, color: 'var(--fg-sub-dark)' }}>Ask anything, or branch this thread…</div>
                <div style={{ background: 'var(--accent)', width: 28, height: 28, borderRadius: 999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                  <i data-lucide="arrow-up" style={{ width: 14, height: 14 }}></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

window.Showcase = Showcase;
