import { useRef } from 'react'
import { cartMessage, MINIMUM_PIECES, MINIMUM_PRICE_LIMIT } from '../../lib/cart'
import { formatRupiah, hasPrice, priceWithUnit } from '../../lib/format'
import { buildWaLink } from '../../lib/whatsapp'
import store from '../../data/store.json'
import useModalBehavior from '../../hooks/useModalBehavior'
import Button from '../ui/Button'
import Icon from '../ui/Icon'

export default function CartPanel({ open, onClose, lines, summary, onQuantityChange }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  useModalBehavior(open, panelRef, onClose)
  if (!open) return null

  return (
    <div className="detail-overlay">
      <div className="detail-backdrop" aria-hidden="true" onClick={onClose} />
      <div ref={panelRef} className="detail-panel cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="sheet-handle" aria-hidden="true" />
        <h2 id="cart-title">Keranjang</h2>
        <button ref={closeRef} type="button" data-autofocus className="detail-close" aria-label="Tutup keranjang" onClick={onClose}>
          <Icon name="close" />
        </button>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <p>Keranjang masih kosong.</p>
            <Button onClick={onClose}>Pilih kue</Button>
          </div>
        ) : (
          <>
            <ul className="cart-lines">
              {lines.map((line) => {
                const { product, variant, quantity } = line
                const name = variant.label ? `${product.name} (${variant.label})` : product.name
                return (
                  <li className="cart-line" key={JSON.stringify([line.productId, line.variantLabel])}>
                    <div className="cart-line-price">
                      <div><h3>{name}</h3><p>{priceWithUnit(variant.price, product.unit)}</p></div>
                      {hasPrice(variant.price) && <b>{formatRupiah(variant.price * quantity)}</b>}
                    </div>
                    <div className="cart-line-controls">
                      <div className="cart-stepper" role="group" aria-label={`Jumlah ${name}`}>
                        <button type="button" aria-label={`Kurangi ${name}`} disabled={quantity === 1} onClick={() => {
                          if (quantity === 2) closeRef.current?.focus()
                          onQuantityChange(line, quantity - 1)
                        }}>−</button>
                        <span>{quantity} {product.unit}</span>
                        <button type="button" aria-label={`Tambah ${name}`} disabled={quantity === Number.MAX_SAFE_INTEGER} onClick={() => onQuantityChange(line, quantity + 1)}>+</button>
                      </div>
                      <button type="button" className="cart-remove" aria-label={`Hapus ${name}`} onClick={() => {
                        closeRef.current?.focus()
                        onQuantityChange(line, 0)
                      }}>Hapus</button>
                    </div>
                  </li>
                )
              })}
            </ul>
            {summary.subtotal > 0 && (
              <p className="cart-subtotal">
                <span>{summary.hasUnpricedItems ? 'Subtotal sementara' : 'Subtotal produk'}</span>
                <strong>{formatRupiah(summary.subtotal)}</strong>
              </p>
            )}
            <div aria-live="polite">
              {(summary.shortfalls.length > 0 || summary.hasUnpricedItems) && (
                <div className="cart-notice">
                  {summary.shortfalls.length > 0 && (
                    <>
                      <p>Minimum {MINIMUM_PIECES} pcs per produk untuk harga {formatRupiah(MINIMUM_PRICE_LIMIT)} ke bawah.</p>
                      <ul>
                        {summary.shortfalls.map(({ id, name, quantity, missing }) => (
                          <li key={id}>{name}: {quantity}/{MINIMUM_PIECES} pcs, kurang {missing} pcs</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {summary.hasUnpricedItems && <p>Tanyakan harga produk yang belum tercantum lewat WhatsApp.</p>}
                </div>
              )}
            </div>
            <Button href={buildWaLink(cartMessage(store.name, lines, summary))} variant="whatsapp" className="cart-wa-button w-full" external>
              <Icon name="whatsapp" />
              {summary.canOrder ? 'Pesan via WhatsApp' : 'Tanya via WhatsApp'}
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
