import { Link } from 'react-router-dom'
import { cn } from '@/utils/cn'

const variants = {
  primary: 'bg-alf text-white hover:bg-alf-600 shadow-card hover:shadow-hover',
  secondary: 'border border-charcoal text-charcoal hover:bg-charcoal hover:text-white',
  ghost: 'text-alf hover:text-alf-600',
  invert: 'bg-white text-charcoal hover:bg-bg-muted',
}

const sizes = {
  md: 'h-12 px-6 text-[15px]',
  sm: 'h-10 px-4 text-sm',
  lg: 'h-14 px-8 text-base',
}

/**
 * Polymorphic button: renders <Link> when `to`, <a> when `href`, else <button>.
 * Props: variant (primary|secondary|ghost|invert), size (sm|md|lg), to, href, className, ...rest
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  className,
  children,
  ...rest
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-amber-brand',
    variant !== 'ghost' && 'active:translate-y-px',
    variants[variant],
    sizes[size],
    className,
  )

  if (to) return <Link to={to} className={classes} {...rest}>{children}</Link>
  if (href) return <a href={href} className={classes} {...rest}>{children}</a>
  return <button className={classes} {...rest}>{children}</button>
}
