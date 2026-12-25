import ProductImage from '../product/ProductImage'
import { priceSummary } from '../../lib/format'

export default function ProductCard({ product, onSelect, onQuickAdd, eager }) {
  const hasOptions = product.variants.length > 1

  return (
    <li className="product-card">
      <div className="product-card-main">
        <ProductImage src={product.image} alt={product.name} eager={eager} dimmed={!product.available} className="product-photo" />
        <div className="product-copy">
          <span className="product-name">{product.name}</span>
          <span className="product-price">{priceSummary(product)}</span>
        </div>
        {!product.available && <span className="availability">Sedang tidak tersedia</span>}
        <button type="button" className="product-detail-trigger" aria-label={`Lihat detail ${product.name}`} aria-haspopup="dialog" onClick={() => onSelect(product)} />
      </div>
      <button
        type="button"
        className="product-add"
        aria-label={`Tambah ${product.name} ke keranjang`}
        aria-haspopup={hasOptions ? 'dialog' : undefined}
        disabled={!product.available || product.variants.length === 0}
        onClick={() => onQuickAdd(product)}
      >
        <span aria-hidden="true">+</span> Tambah
      </button>
    </li>
  )
}
