// Composer — textarea + tools chips + send
function Composer({ onSend }) {
  const [val, setVal] = React.useState('');
  const taRef = React.useRef(null);

  const send = () => {
    const v = val.trim();
    if (!v) return;
    onSend(v);
    setVal('');
    if (taRef.current) taRef.current.style.height = 'auto';
  };

  const onKey = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };
  const onInput = e => {
    setVal(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px';
  };

  return (
    <div className="composer-wrap">
      <div className="composer">
        <textarea
          ref={taRef}
          value={val}
          onChange={onInput}
          onKeyDown={onKey}
          placeholder="Ask TensAI, or branch this thread…"
          rows={1}
        />
        <div className="composer-bar">
          <button className="chip"><i data-lucide="paperclip" style={{ width: 12, height: 12 }}></i> Attach</button>
          <button className="chip"><i data-lucide="globe" style={{ width: 12, height: 12 }}></i> Web</button>
          <button className="chip"><i data-lucide="database" style={{ width: 12, height: 12 }}></i> Sources</button>
          <button className="chip"><i data-lucide="sparkles" style={{ width: 12, height: 12 }}></i> Agents</button>
          <div className="spacer"></div>
          <span style={{ fontSize: 11, color: 'var(--fg-4)', fontFamily: 'var(--font-mono)' }}>{val.length}</span>
          <button className="send-btn" disabled={!val.trim()} onClick={send} title="Send (Enter)">
            <i data-lucide="arrow-up" style={{ width: 16, height: 16 }}></i>
          </button>
        </div>
      </div>
    </div>
  );
}
window.Composer = Composer;
