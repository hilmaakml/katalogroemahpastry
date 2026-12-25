import { useState } from 'react'

const PLACEHOLDER_PATH = '/images/placeholder.svg'

export default function ProductImage(props) {
  return <ImageContent key={props.src} {...props} />
}

function ImageContent({ src, alt, className = '', eager = false, dimmed = false }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const placeholder = !src || src === PLACEHOLDER_PATH || failed

  return (
    <div className={`image-frame ${className} ${dimmed ? 'is-unavailable' : ''}`}>
      {placeholder ? (
        <div className="photo-placeholder">
          <span className="cake-silhouette" aria-hidden="true" />
          <span>Foto belum tersedia</span>
        </div>
      ) : (
        <>
          {!loaded && <span className="image-loading" aria-hidden="true" />}
          <img
            src={src}
            alt={alt}
            width="600"
            height="600"
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
          />
        </>
      )}
    </div>
  )
}
