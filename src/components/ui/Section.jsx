import { cn } from '@/utils/cn'

/** Vertical-rhythm section wrapper. tone: white | muted | dark | red */
const tones = {
  white: 'bg-bg text-ink',
  muted: 'bg-bg-muted text-ink',
  dark: 'bg-charcoal text-white',
  red: 'bg-alf text-white',
}

export default function Section({ tone = 'white', className, children, ...rest }) {
  return (
    <section className={cn('py-14 md:py-20', tones[tone], className)} {...rest}>
      <div className="container">{children}</div>
    </section>
  )
}
