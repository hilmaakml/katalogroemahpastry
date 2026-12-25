import { useEffect, useState } from 'react'
import { addCartItem, getCartLines, isQuantity, summarizeCart } from '../lib/cart'

const STORAGE_KEY = 'roemah-pastry-cart'

function loadCart(products) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(saved)) return []
    return getCartLines(saved, products).reduce(
      (entries, { productId, variantLabel, quantity }) => addCartItem(entries, productId, variantLabel, quantity),
      [],
    )
  } catch {
    return []
  }
}

export default function useCart(products) {
  const [entries, setEntries] = useState(() => loadCart(products))
  const lines = getCartLines(entries, products)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    } catch {
      // The cart still works for this visit if browser storage is unavailable.
    }
  }, [entries])

  function addItem(product, variant, quantity) {
    setEntries((current) => addCartItem(current, product.id, variant.label, quantity))
  }

  function changeQuantity(line, quantity) {
    if (quantity !== 0 && !isQuantity(quantity)) return
    setEntries((current) => current.flatMap((entry) => {
      if (entry.productId !== line.productId || entry.variantLabel !== line.variantLabel) return [entry]
      return quantity === 0 ? [] : [{ ...entry, quantity }]
    }))
  }

  return { lines, summary: summarizeCart(lines), addItem, changeQuantity }
}
