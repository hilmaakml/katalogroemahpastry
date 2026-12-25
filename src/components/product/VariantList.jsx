import { hasPrice, priceWithUnit } from '../../lib/format'
export default function VariantList({ variants = [], unit }) {
  return <ul className="variant-list">{variants.map((v, i) => <li key={v.label || i}><span>{v.label ? `${v.label} · per ${unit}` : `Per ${unit}`}</span><b>{hasPrice(v.price) ? priceWithUnit(v.price, unit) : 'Hubungi kami'}</b></li>)}</ul>
}
