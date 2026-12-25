const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

export function hasPrice(price) {
  return typeof price === 'number' && Number.isFinite(price) && price > 0
}

// Intl puts a non-breaking space after "Rp"; the shop writes it as "Rp2.500".
export function formatRupiah(price) {
  return rupiah.format(price).replace(/\s/g, '')
}

// One price with its unit, e.g. "Rp2.500 / pcs". Missing price reads "Hubungi kami".
export function priceWithUnit(price, unit) {
  return hasPrice(price) ? `${formatRupiah(price)} / ${unit}` : 'Hubungi kami'
}

// Card line: the single price, or the lowest one prefixed with "Mulai" when variants differ.
export function priceSummary({ variants = [], unit }) {
  const prices = variants.map((v) => v.price).filter(hasPrice)
  if (prices.length === 0) return 'Hubungi kami'
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  return min === max ? priceWithUnit(min, unit) : `${formatRupiah(min)} – ${formatRupiah(max)} / ${unit}`
}
