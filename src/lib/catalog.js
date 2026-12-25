import products from '../data/products.json'
import categories from '../data/categories.json'

export const ALL = 'semua'

export { products, categories }

export function categoryLabel(id) {
  return categories.find((c) => c.id === id)?.label ?? id
}

function normalize(text) {
  return text.toLocaleLowerCase('id-ID').normalize('NFD').replace(/[̀-ͯ]/g, '').trim()
}

export function filterProducts(list, { category = ALL, query = '' } = {}) {
  const q = normalize(query)
  return list.filter((p) => {
    if (category !== ALL && p.category !== category) return false
    if (q && ![p.name, ...(p.tags ?? [])].some((name) => normalize(name).includes(q))) return false
    return true
  })
}
