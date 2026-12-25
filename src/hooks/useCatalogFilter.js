import { useDeferredValue, useMemo, useState } from 'react'
import { ALL, filterProducts } from '../lib/catalog'

export default function useCatalogFilter(products) {
  const [category, setCategory] = useState(ALL)
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)

  const results = useMemo(
    () => filterProducts(products, { category, query: deferredQuery }),
    [products, category, deferredQuery],
  )

  return { category, setCategory, query, setQuery, results }
}
