const tones = {
  default: 'bg-accent text-ink',
  // "Sedang tidak tersedia": dark so it reads over a dimmed photo.
  muted: 'bg-brown text-white',
}

export default function Tag({ tone = 'default', className = '', children }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-sm font-bold leading-tight ${tones[tone]} ${className}`}>
      {children}
    </span>
  )
}
