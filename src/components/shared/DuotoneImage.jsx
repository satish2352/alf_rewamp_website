import { cn } from '@/utils/cn'

/**
 * DuotoneImage — wraps a photo in the brand charcoal/red duotone treatment so any
 * stock or real photo reads as cohesive industrial imagery.
 * Props: src, alt, className (wrapper), imgClassName, overlay (bool), eager (bool)
 */
export default function DuotoneImage({
  src,
  alt = '',
  className,
  imgClassName,
  overlay = true,
  eager = false,
}) {
  return (
    <div className={cn('relative overflow-hidden bg-charcoal', overlay && 'duotone-overlay', className)}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={cn('h-full w-full object-cover duotone transition-transform duration-700', imgClassName)}
      />
    </div>
  )
}
