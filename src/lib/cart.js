import { formatRupiah, hasPrice } from './format.js'

export const MINIMUM_PIECES = 30
export const MINIMUM_PRICE_LIMIT = 3000

export function requiresMinimum(unit, price) {
  return unit === 'pcs' && hasPrice(price) && price <= MINIMUM_PRICE_LIMIT
}

export function isQuantity(value) {
  return Number.isSafeInteger(value) && value > 0
}

export function getCartLines(entries, products) {
  const productsById = new Map(products.map((product) => [product.id, product]))
  return entries.flatMap((entry) => {
    if (!entry || !isQuantity(entry.quantity)) return []
    const product = productsById.get(entry.productId)
    const variant = product?.variants.find(({ label }) => label === entry.variantLabel)
    if (!product?.available || !variant) return []
    return [{ ...entry, product, variant }]
  })
}

export function addCartItem(entries, productId, variantLabel, quantity) {
  if (!isQuantity(quantity)) return entries
  const existing = entries.find((entry) => entry.productId === productId && entry.variantLabel === variantLabel)
  if (!existing) return [...entries, { productId, variantLabel, quantity }]

  const combined = existing.quantity + quantity
  if (!isQuantity(combined)) return entries
  return entries.map((entry) => entry === existing ? { ...entry, quantity: combined } : entry)
}

export function summarizeCart(lines) {
  const minimums = new Map()
  let count = 0
  let subtotal = 0
  let hasUnpricedItems = false

  for (const { product, variant, quantity } of lines) {
    count += quantity
    if (hasPrice(variant.price)) subtotal += variant.price * quantity
    else hasUnpricedItems = true

    if (requiresMinimum(product.unit, variant.price)) {
      const previous = minimums.get(product.id)?.quantity ?? 0
      minimums.set(product.id, { name: product.name, quantity: previous + quantity })
    }
  }

  const shortfalls = [...minimums.entries()]
    .filter(([, item]) => item.quantity < MINIMUM_PIECES)
    .map(([id, item]) => ({ id, ...item, missing: MINIMUM_PIECES - item.quantity }))

  return { count, subtotal, shortfalls, hasUnpricedItems, canOrder: count > 0 && !shortfalls.length && !hasUnpricedItems }
}

export function cartMessage(storeName, lines, { subtotal, shortfalls, hasUnpricedItems, canOrder }) {
  const greeting = canOrder
    ? `Halo ${storeName}, saya ingin pesan:`
    : `Halo ${storeName}, saya ingin tanya tentang pesanan ini:`
  const items = lines.map(({ product, variant, quantity }) => {
    const name = variant.label ? `${product.name} (${variant.label})` : product.name
    const amount = hasPrice(variant.price) ? formatRupiah(variant.price * quantity) : 'harga belum tercantum'
    return `- ${name} × ${quantity} ${product.unit} — ${amount}`
  })
  const details = []
  if (subtotal) details.push(`${hasUnpricedItems ? 'Subtotal sementara' : 'Subtotal produk'}: ${formatRupiah(subtotal)}`)
  if (shortfalls.length) {
    const quantities = shortfalls.map(({ name, quantity }) => `${name} ${quantity} pcs`).join(', ')
    details.push(`Apakah boleh pesan ${quantities} meski di bawah minimum ${MINIMUM_PIECES} pcs per produk?`)
  }
  if (hasUnpricedItems) details.push('Boleh info harga produk yang belum tercantum?')
  return [greeting, ...items, '', ...details].join('\n').trim()
}
