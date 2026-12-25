import { useRef, useState } from 'react'
import useModalBehavior from '../../hooks/useModalBehavior'
import { categoryLabel } from '../../lib/catalog'
import ProductImage from './ProductImage'
import VariantList from './VariantList'
import Icon from '../ui/Icon'
export default function ProductDetail({ product, onClose, actions }) {
  const panelRef = useRef(null)
  useModalBehavior(Boolean(product), panelRef, onClose)
  if (!product) return null
  return <div className="detail-overlay"><div className="detail-backdrop" aria-hidden="true" onClick={onClose} /><div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="detail-title" className="detail-panel"><div className="sheet-handle" aria-hidden="true" /><div className="detail-photo-wrap"><DetailPhotos key={product.id} product={product} /><button type="button" onClick={onClose} data-autofocus aria-label="Tutup detail produk" className="detail-close"><Icon name="close" /></button></div><div><p className="detail-category">{categoryLabel(product.category)}</p><h2 id="detail-title">{product.name}</h2></div>{product.description && <p>{product.description}</p>}{!product.available && <p className="availability">Kue ini sedang tidak tersedia. Tanyakan kapan bisa dipesan lagi lewat WhatsApp.</p>}<VariantList variants={product.variants} unit={product.unit} />{actions?.(product)}</div></div>
}

function DetailPhotos({ product }) {
  const [active, setActive] = useState(0)
  const photos = [product.image, ...(product.gallery ?? [])]
  return (
    <>
      <ProductImage src={photos[active]} alt={product.name} eager dimmed={!product.available} className="detail-photo" />
      {photos.length > 1 && (
        <div className="detail-thumbnails">
          {photos.map((src, index) => (
            <button key={src} type="button" aria-label={`Lihat foto ${index + 1} ${product.name}`}
              aria-pressed={active === index} onClick={() => setActive(index)}>
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </>
  )
}
