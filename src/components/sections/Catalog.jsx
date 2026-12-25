import { useEffect, useRef, useState } from 'react'
import { categories, products, categoryLabel, ALL } from '../../lib/catalog'
import useCatalogFilter from '../../hooks/useCatalogFilter'
import useCart from '../../hooks/useCart'
import CategoryChips from '../catalog/CategoryChips'
import SearchBar from '../catalog/SearchBar'
import ProductGrid from '../catalog/ProductGrid'
import EmptyState from '../catalog/EmptyState'
import ProductDetail from '../product/ProductDetail'
import AddToCart from '../cart/AddToCart'
import CartPanel from '../cart/CartPanel'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { buildWaLink } from '../../lib/whatsapp'
import { hasPrice, priceWithUnit } from '../../lib/format'
import store from '../../data/store.json'
export default function Catalog() {
  const { category, setCategory, query, setQuery, results } = useCatalogFilter(products)
  const [selected, setSelected] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [cartNotice, setCartNotice] = useState(null)
  const { lines, summary, addItem, changeQuantity } = useCart(products)
  const resultsRef = useRef(null)
  const filtersRef = useRef(null)
  const groups = categories.map((c) => ({ ...c, items: results.filter((p) => p.category === c.id) })).filter((g) => g.items.length)
  useEffect(() => {
    const el = resultsRef.current
    const height = filtersRef.current?.offsetHeight ?? 140
    if (el && el.getBoundingClientRect().top < height) window.scrollBy({ top: el.getBoundingClientRect().top - height, behavior: 'instant' })
  }, [results])

  useEffect(() => {
    if (!cartNotice) return
    const timeout = window.setTimeout(() => setCartNotice(null), 3500)
    return () => window.clearTimeout(timeout)
  }, [cartNotice])

  function addToCart(product, variant, quantity) {
    addItem(product, variant, quantity)
    setSelected(null)
    setCartNotice({ text: `${quantity} ${product.unit} ${product.name} ditambahkan` })
  }

  function quickAdd(product) {
    if (!product.available || product.variants.length === 0) return
    if (product.variants.length === 1) {
      addToCart(product, product.variants[0], 1)
    } else {
      setSelected(product)
    }
  }

  return <section id="katalog" aria-label="Katalog kue">
    <div ref={filtersRef} className="catalog-filters">
      <div className="page-width filters-inner">
        <div className="catalog-search-row">
          <SearchBar value={query} onChange={setQuery} />
          <button type="button" className="cart-trigger" aria-haspopup="dialog" aria-label={`Buka keranjang (${summary.count} item)`} onClick={() => {
            setCartNotice(null)
            setCartOpen(true)
          }}>
            <Icon name="cart" />
            <span className="cart-trigger-label">Keranjang</span>
            <span className="cart-count" aria-hidden="true">{summary.count > 99 ? '99+' : summary.count}</span>
          </button>
        </div>
        <CategoryChips categories={categories} value={category} onChange={setCategory} />
      </div>
    </div>
    <div ref={resultsRef} className="catalog-groups page-width"><p role="status" className="sr-only">{results.length} produk{query.trim() && ` untuk ${query.trim()}`}</p>
      {groups.map((g) => (
        <section className="catalog-group" key={g.id} aria-labelledby={`group-${g.id}`}>
          <div className="group-heading">
            <h2 id={`group-${g.id}`}>{g.label}</h2>
            <span>{g.items.every((item) => item.unit === g.items[0].unit) && `per ${g.items[0].unit} \u00b7 `}{g.items.length} item</span>
          </div>
          <ProductGrid products={g.items} onSelect={setSelected} onQuickAdd={quickAdd} />
        </section>
      ))}
      {!results.length && <EmptyState query={query} categoryName={categoryLabel(category)} onReset={() => setQuery('')} onShowAll={() => setCategory(ALL)} />}
    </div>
    <ProductDetail product={selected} onClose={() => setSelected(null)} actions={(product) => {
      const prices = product.variants.filter(({ price }) => hasPrice(price)).map(({ label, price }) => {
        const amount = priceWithUnit(price, product.unit)
        return label ? `${label}: ${amount}` : amount
      })
      const greeting = `Halo ${store.name}, saya mau tanya tentang *${product.name}*`
      const message = prices.length
        ? `${greeting} (${prices.join(', ')}). Apakah tersedia?`
        : `${greeting}. Apakah tersedia dan berapa harganya?`

      return (
        <>
          <AddToCart key={product.id} product={product} onAdd={addToCart} />
          <div className="detail-actions">
            <Button href={buildWaLink(message)} variant="whatsapp" external className="w-full">
              <Icon name="whatsapp" />Tanya via WhatsApp
            </Button>
            <p>{prices.length ? 'Pesan otomatis berisi nama & harga produk ini' : 'Pesan otomatis menanyakan harga dan ketersediaan'}</p>
          </div>
        </>
      )
    }} />
    <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} lines={lines} summary={summary} onQuantityChange={changeQuantity} />
    <div role="status" className="cart-status">
      {cartNotice && <p>{cartNotice.text}</p>}
    </div>
  </section>
}
