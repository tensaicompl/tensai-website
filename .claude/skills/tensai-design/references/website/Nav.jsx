// Navigation bar (sticky, translucent on scroll)
function Nav() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyle = {
    position: 'sticky', top: 0, zIndex: 50,
    height: 112, padding: '0 32px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    background: scrolled ? 'rgba(250,250,250,0.82)' : 'transparent',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
    transition: 'background 200ms, border-color 200ms, backdrop-filter 200ms'
  };

  const links = ['Product', 'Solutions', 'Pricing', 'Docs', 'Company'];

  return (
    <nav style={navStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center', textDecoration:'none' }}>
          <img src="../../assets/logos/icon-black.svg" alt="" style={{ height: 96, width: 96 }} />
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em', color: 'var(--color-midnight)', lineHeight: 1, marginLeft: -10 }}>
            TensAI
          </span>
        </a>
        <div style={{ display: 'flex', gap: 26 }}>
          {links.map(l => (
            <a key={l} href="#" style={{ fontSize: 14, fontWeight: 500, color: 'var(--fg-2)' }}>{l}</a>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button className="btn ghost">Sign in</button>
        <button className="btn primary sm">Get started</button>
      </div>
    </nav>
  );
}

window.Nav = Nav;
