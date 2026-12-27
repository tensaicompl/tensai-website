// Footer
function Footer() {
  const cols = [
    { title: 'Product', items: ['Overview', 'Threads', 'Agents', 'Connectors', 'Changelog'] },
    { title: 'Solutions', items: ['Research', 'Engineering', 'Operations', 'Legal'] },
    { title: 'Company', items: ['About', 'Careers', 'Press', 'Contact'] },
    { title: 'Resources', items: ['Docs', 'Cookbook', 'API reference', 'Security'] },
  ];

  return (
    <footer style={{ background: 'var(--color-midnight)', color: 'var(--fg-on-dark)', padding: '72px 32px 36px' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.4fr repeat(4, 1fr)', gap: 48 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src="../../assets/logos/icon-black.svg" alt="" style={{ height: 64, width: 64, filter: 'invert(1)' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.02em', marginLeft: -8 }}>TensAI</span>
          </div>
          <p style={{ fontSize: 14, color: 'var(--fg-sub-dark)', marginTop: 14, lineHeight: 1.6, maxWidth: 280 }}>
            Driving innovation. One brushstroke. One system.
          </p>
        </div>
        {cols.map(c => (
          <div key={c.title}>
            <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--fg-sub-dark)' }}>{c.title}</div>
            <ul style={{ listStyle: 'none', padding: 0, marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {c.items.map(i => (
                <li key={i}><a style={{ fontSize: 14, color: 'var(--fg-on-dark)' }} href="#">{i}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: 1200, margin: '60px auto 0', paddingTop: 28, borderTop: '1px solid var(--color-midnight-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ fontSize: 13, color: 'var(--fg-sub-dark)' }}>© 2026 TensAI Inc.</div>
        <div style={{ display: 'flex', gap: 20, fontSize: 13, color: 'var(--fg-sub-dark)' }}>
          <a style={{ color: 'inherit' }} href="#">Privacy</a>
          <a style={{ color: 'inherit' }} href="#">Terms</a>
          <a style={{ color: 'inherit' }} href="#">Security</a>
          <a style={{ color: 'inherit' }} href="#">Status</a>
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
