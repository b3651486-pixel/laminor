export function FilterGroup({ title, action, onAction, children }) {
  return (
    <div className="filter-group">
      <div className="filter-head">
        <span>{title}</span>
        {action ? (
          <button type="button" onClick={onAction}>
            {action}
          </button>
        ) : null}
      </div>
      <div className="filter-options">{children}</div>
    </div>
  )
}

export function FilterOption({ label, count, active, onClick }) {
  return (
    <button type="button" className={`filter-option ${active ? 'active' : ''}`} onClick={onClick}>
      <span className="filter-check">{active ? '✓' : ''}</span>
      <span className="filter-name">{label}</span>
      <span className="filter-count">{count}</span>
    </button>
  )
}
