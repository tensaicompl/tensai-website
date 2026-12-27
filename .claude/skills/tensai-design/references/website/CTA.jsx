// Bottom CTA — full-bleed black with the enso as the centerpiece
function CTA() {
  return (
    <section style={{ background: '#000', color: '#fff', padding: '120px 32px', position: 'relative', overflow: 'hidden' }}>
      <img src="../../assets/logos/icon-black.svg" alt="" style={{
        position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
        width: 760, opacity: 0.16, pointerEvents: 'none', filter: 'invert(1)'
      }} />
      <div className="container" style={{ position: 'relative', textAlign: 'center', maxWidth: 760, margin: '0 auto' }}>
        <div style={{ fontSize: 11, fontWeight: 600, textTransform:'uppercase', letterSpacing: '0.18em', color: '#94A3B8' }}>
          DRIVING INNOVATION
        </div>
        <h2 className="h2" style={{ marginTop: 14, fontSize: 60, color: '#fff' }}>
          One brushstroke. Then ship.
        </h2>
        <p className="lead" style={{ marginTop: 18, color: '#94A3B8' }}>
          Spin up a workspace in under 60 seconds. Free for individuals, forever.
        </p>
        <div style={{ marginTop: 36, display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn primary lg">Start free</button>
          <button className="btn" style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.18)', padding: '14px 26px', borderRadius: 999, fontWeight: 600, fontSize: 15 }}>Book a demo</button>
        </div>
      </div>
    </section>
  );
}

window.CTA = CTA;
