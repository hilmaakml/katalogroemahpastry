import ProductCard from './ProductCard'
export default function ProductGrid({ products, onSelect, onQuickAdd }) {
  return (
    <ul className="product-grid">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} onSelect={onSelect} onQuickAdd={onQuickAdd} eager={index < 2} />
      ))}
    </ul>
  )
}
