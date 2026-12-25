import { useState } from 'react'
import { isQuantity, MINIMUM_PIECES, requiresMinimum } from '../../lib/cart'
import { priceWithUnit } from '../../lib/format'
import Button from '../ui/Button'

export default function AddToCart({ product, onAdd }) {
  const [variantIndex, setVariantIndex] = useState(0)
  const [quantity, setQuantity] = useState('1')
  const variant = product.variants[variantIndex]
  if (!product.available || !variant) return null

  function submit(event) {
    event.preventDefault()
    const count = Number(quantity)
    if (isQuantity(count)) onAdd(product, variant, count)
  }

  return (
    <form className="add-to-cart" onSubmit={submit}>
      <div className="cart-fields">
        {product.variants.length > 1 && (
          <label>
            Varian
            <select value={variantIndex} onChange={(event) => setVariantIndex(Number(event.target.value))}>
              {product.variants.map(({ label, price }, index) => (
                <option key={index} value={index}>{label || 'Standar'} · {priceWithUnit(price, product.unit)}</option>
              ))}
            </select>
          </label>
        )}
        <label className="cart-quantity-field">
          Jumlah ({product.unit})
          <input type="number" inputMode="numeric" min="1" step="1" max={Number.MAX_SAFE_INTEGER} required value={quantity} onChange={(event) => setQuantity(event.target.value)} />
        </label>
      </div>
      {requiresMinimum(product.unit, variant.price) && (
        <p className="cart-hint">Minimum {MINIMUM_PIECES} pcs untuk produk ini. Jumlah lebih sedikit bisa ditanyakan lewat WhatsApp.</p>
      )}
      <Button type="submit" className="w-full">Tambah ke keranjang</Button>
    </form>
  )
}
