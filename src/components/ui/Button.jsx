const base =
  'inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-base font-bold transition duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50'

const variants = {
  // Ink text on accent (6.27:1); the brown border keeps the button's edge visible on cream.
  primary: 'border-2 border-brown bg-accent text-ink hover:brightness-95',
  outline: 'border-2 border-brown text-ink hover:bg-brown hover:text-white',
  // Secondary action on the brown hero.
  'outline-light': 'border-2 border-white text-white hover:bg-white hover:text-ink',
  whatsapp: 'bg-wa text-white hover:bg-wa-dark',
}

// Renders <a> when href is given, otherwise <button>.
export default function Button({ href, variant = 'primary', className = '', external, children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (href) {
    const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={cls} {...ext} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  )
}
