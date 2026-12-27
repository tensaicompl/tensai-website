// Sidebar — branded chrome, threads, files, user
function Sidebar({ threads, activeThreadId, onSelectThread, onNewThread }) {
  return (
    <aside className="sidebar">
      <div className="sb-header">
        <img className="sb-logo-mark" src="../../assets/logos/icon-black.svg" alt="" />
        <span className="sb-brand">TensAI</span>
      </div>

      <div className="sb-action">
        <button className="sb-new-btn" onClick={onNewThread}>
          <i data-lucide="plus" style={{ width: 16, height: 16 }}></i>
          New thread
        </button>
      </div>

      <div className="sb-search">
        <i data-lucide="search" style={{ width: 14, height: 14 }}></i>
        <input placeholder="Search threads…" />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-4)' }}>⌘K</span>
      </div>

      <div className="sb-section-label">Threads</div>
      <div className="sb-list">
        {threads.map(t => (
          <button key={t.id}
            className={`sb-item ${t.id === activeThreadId ? 'active' : ''}`}
            onClick={() => onSelectThread(t.id)}>
            <i data-lucide={t.id === activeThreadId ? 'message-square-dot' : 'message-square'} style={{ width: 14, height: 14 }}></i>
            <span style={{ overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{t.title}</span>
            <span className="meta">{t.turns}</span>
          </button>
        ))}
      </div>

      <div className="sb-section-label" style={{ marginTop: 14 }}>Workspace</div>
      <div className="sb-list">
        {[
          ['folder', 'Pricing v2', '4'],
          ['folder', 'Q4 planning', '12'],
          ['file-text', 'Docs index', null],
          ['users', 'Team', null],
        ].map(([icon, label, n], i) => (
          <button key={i} className="sb-item">
            <i data-lucide={icon} style={{ width: 14, height: 14 }}></i>
            <span>{label}</span>
            {n && <span className="meta">{n}</span>}
          </button>
        ))}
      </div>

      <div className="sb-user">
        <div className="avatar">AK</div>
        <div>
          <div className="name">Ada Kim</div>
          <div className="role">Northwind · Pro plan</div>
        </div>
        <button className="tb-icon-btn" style={{ marginLeft: 'auto', width: 28, height: 28 }}>
          <i data-lucide="chevrons-up-down" style={{ width: 14, height: 14 }}></i>
        </button>
      </div>
    </aside>
  );
}
window.Sidebar = Sidebar;
