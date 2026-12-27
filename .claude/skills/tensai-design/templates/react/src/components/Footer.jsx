export default function Footer() {
  return (
    <footer style={{
      background: 'var(--color-midnight)', color: 'var(--fg-on-dark)',
      padding: '56px 32px 32px', marginTop: 64
    }}>
      <div className="container" style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: 24
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src="/icon-black.svg" alt="" style={{ height: 64, width: 64, filter: 'invert(1)' }} />
          <span style={{
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20,
            letterSpacing: '-0.02em', marginLeft: -8
          }}>TensAI</span>
        </div>
        <div style={{ fontSize: 13, color: 'var(--fg-sub-dark)' }}>
          © 2026 TensAI Inc. · Driving innovation.
        </div>
      </div>
    </footer>
  );
}
