// EmptyState — shown for a brand new thread (large enso + prompts)
function EmptyState({ onPick }) {
  const prompts = [
    'Summarize the last 7 days of customer interviews.',
    'Draft a v2 pricing page from these notes.',
    'Compare our roadmap with the latest competitor brief.',
    'Find every reference to "onboarding" in last quarter\'s tickets.',
  ];
  return (
    <div className="empty">
      <img src="../../assets/logos/icon-black.svg" alt="" />
      <h2>Start a thread.</h2>
      <p>One brushstroke. One system. Ask anything — TensAI will route, reason, and return with sources.</p>
      <div className="prompt-row">
        {prompts.map(p => (
          <button key={p} className="prompt" onClick={() => onPick && onPick(p)}>{p}</button>
        ))}
      </div>
    </div>
  );
}
window.EmptyState = EmptyState;
