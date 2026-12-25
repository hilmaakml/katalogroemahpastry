import Chip from '../ui/Chip'
import { ALL } from '../../lib/catalog'
export default function CategoryChips({ categories, value, onChange }) {
  return <div role="group" aria-label="Filter kategori" className="category-chips">{[{ id: ALL, label: 'Semua' }, ...categories].map((c) => <Chip key={c.id} active={c.id === value} onClick={() => onChange(c.id)}>{c.label}</Chip>)}</div>
}
