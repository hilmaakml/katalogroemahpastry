// White surface with a tan hairline. `interactive` adds the lift + shadow used by clickable cards.
export default function Card({ as: Tag = 'div', interactive = false, className = '', children, ...rest }) {
  const hover = interactive
    ? 'cursor-pointer transition duration-200 hover:-translate-y-1 hover:shadow-card active:translate-y-0 active:scale-[0.98] focus-within:ring-[3px] focus-within:ring-ink focus-within:ring-offset-2 focus-within:ring-offset-cream'
    : ''
  return (
    <Tag className={`rounded-card border border-tan bg-white ${hover} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
