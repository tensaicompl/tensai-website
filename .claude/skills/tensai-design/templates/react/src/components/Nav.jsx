export default function Nav() {
  const links = ['Product', 'Solutions', 'Pricing', 'Docs'];
  return (
    <nav style={{
      height: 112, padding: '0 32px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(250,250,250,0.82)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)'
    }}>
      <a href="/" style={{ display: 'flex', alignItems: 'center' }}>
        <img src="/icon-black.svg" alt="TensAI" style={{ height: 96, width: 96 }} />
        <span style={{
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22,
          letterSpacing: '-0.02em', color: 'var(--color-midnight)',
          marginLeft: -10, lineHeight: 1
        }}>TensAI</span>
      </a>
      <div style={{ display: 'flex', gap: 26, fontSize: 14, fontWeight: 500, color: 'var(--fg-2)' }}>
        {links.map(l => <a key={l} href="#">{l}</a>)}
      </div>
      <button className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>Get started</button>
    </nav>
  );
}
