export default function Chip({ active, onClick, children }) {
  return <button type="button" aria-pressed={active} onClick={onClick} className={`category-chip ${active ? 'is-active' : ''}`}>{children}</button>
}
