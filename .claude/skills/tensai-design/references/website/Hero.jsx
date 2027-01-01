// Hero — enso as anchor, headline left, big enso right
function Hero() {
  return (
    <section style={{ padding: '64px 32px 96px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 64, alignItems: 'center' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems:'center', gap: 8, background: 'var(--bg-surface)', color: 'var(--fg-2)', border: '1px solid var(--border)', padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600, letterSpacing: '0.04em' }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, background: 'var(--accent)' }}></span>
            INTRODUCING TENSAI&nbsp;V1
          </div>
          <h1 className="h1" style={{ marginTop: 24, fontSize: 76 }}>
            One brushstroke.<br/>
            One system.
          </h1>
          <p className="lead" style={{ marginTop: 24, maxWidth: 520 }}>
            TensAI is a calm, decisive intelligence layer for product teams. Built for the moments that matter — not the noise around them.
          </p>
          <div style={{ marginTop: 36, display: 'flex', gap: 12, alignItems: 'center' }}>
            <button className="btn primary lg">Start a project</button>
            <button className="btn outline">Talk to sales</button>
          </div>
          <div style={{ marginTop: 28, display:'flex', alignItems:'center', gap: 12, fontSize: 13, color:'var(--fg-3)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6 9 17l-5-5"/></svg>
            No card required &nbsp;·&nbsp; SOC 2 Type II &nbsp;·&nbsp; EU-hosted
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(109,40,217,0.06), transparent 60%)' }}></div>
          <img src="../../assets/logos/icon-black.svg" alt="" style={{ width: 520, height: 520, objectFit: 'contain', position: 'relative', animation: 'ensoIn 1.2s var(--ease-out) both' }} />
        </div>
      </div>
      <style>{`
        @keyframes ensoIn {
          0% { opacity: 0; transform: scale(0.92) rotate(-6deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
      `}</style>
    </section>
  );
}

window.Hero = Hero;
