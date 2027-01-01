// Topbar — thread title, model picker, share, settings
function Topbar({ title }) {
  return (
    <header className="topbar">
      <div className="tb-left">
        <span className="tb-crumb">Threads</span>
        <span style={{ color: 'var(--fg-4)' }}>/</span>
        <span className="tb-title">{title || 'New thread'}</span>
      </div>
      <div className="tb-right">
        <button className="tb-model">
          <span className="dot"></span>
          tensai-v1
          <i data-lucide="chevron-down" style={{ width: 12, height: 12 }}></i>
        </button>
        <button className="tb-icon-btn" title="History"><i data-lucide="history" style={{ width: 16, height: 16 }}></i></button>
        <button className="tb-icon-btn" title="Branch"><i data-lucide="git-branch" style={{ width: 16, height: 16 }}></i></button>
        <button className="tb-icon-btn" title="More"><i data-lucide="more-horizontal" style={{ width: 16, height: 16 }}></i></button>
        <button className="tb-share-btn">Share</button>
      </div>
    </header>
  );
}
window.Topbar = Topbar;
