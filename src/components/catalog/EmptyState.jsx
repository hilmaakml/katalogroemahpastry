import { waLink } from '../../lib/whatsapp'
export default function EmptyState({ query, onReset, onShowAll }) {
  return <div className="empty-state"><h2>Belum ketemu.</h2><p>Coba kata lain, atau tanya langsung lewat WhatsApp.</p><a href={waLink} target="_blank" rel="noopener noreferrer">Tanya via WA</a><button type="button" onClick={query.trim() ? onReset : onShowAll}>{query.trim() ? 'Reset pencarian' : 'Lihat semua kue'}</button></div>
}
