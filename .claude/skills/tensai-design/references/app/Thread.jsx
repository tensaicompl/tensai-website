// Thread — list of messages, user (right midnight bubble) + ai (left white bubble with enso avatar)
function Thread({ messages }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [messages.length]);

  return (
    <div className="thread" ref={ref}>
      <div className="thread-inner">
        {messages.map((m, i) => (
          <Message key={i} m={m} />
        ))}
      </div>
    </div>
  );
}

function Message({ m }) {
  if (m.role === 'user') {
    return (
      <div className="msg user">
        <div className="stack">
          <div className="meta-row"><strong>You</strong> · {m.time}</div>
          <div className="bubble">{m.content}</div>
        </div>
      </div>
    );
  }
  return (
    <div className="msg ai">
      <div className="avatar">
        <img src="../../assets/logos/icon-black.svg" alt="" />
      </div>
      <div className="stack" style={{ flex: 1 }}>
        <div className="meta-row"><strong>TensAI</strong> · {m.model || 'tensai-v1'} · {m.time}</div>
        <div className="bubble">
          {m.content.split('\n\n').map((para, i) => (
            <p key={i} style={{ margin: i === 0 ? 0 : '12px 0 0', color: 'inherit', lineHeight: 1.6 }}>{para}</p>
          ))}
          {m.sources && (
            <div style={{ marginTop: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {m.sources.map((s, i) => (
                <span key={i} style={{
                  background: 'var(--bg-surface)', color: 'var(--fg-2)', border: '1px solid var(--border)',
                  borderRadius: 999, padding: '4px 10px', fontSize: 11, fontWeight: 500,
                  display: 'inline-flex', alignItems: 'center', gap: 5
                }}>
                  <i data-lucide="file-text" style={{ width: 11, height: 11 }}></i>
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="actions">
          <button title="Copy"><i data-lucide="copy" style={{ width: 14, height: 14 }}></i></button>
          <button title="Thumbs up"><i data-lucide="thumbs-up" style={{ width: 14, height: 14 }}></i></button>
          <button title="Thumbs down"><i data-lucide="thumbs-down" style={{ width: 14, height: 14 }}></i></button>
          <button title="Branch"><i data-lucide="git-branch" style={{ width: 14, height: 14 }}></i></button>
          <button title="Retry"><i data-lucide="rotate-cw" style={{ width: 14, height: 14 }}></i></button>
        </div>
      </div>
    </div>
  );
}

window.Thread = Thread;
