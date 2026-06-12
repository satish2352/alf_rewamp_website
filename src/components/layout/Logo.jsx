import { Link } from 'react-router-dom'

/** Wordmark logo. Swap for the official SVG asset when available. */
export default function Logo({ invert = false }) {
  return (
    <Link to="/" className="inline-flex items-baseline gap-2" aria-label="ALF Engineering — home">
      <span className="font-display text-2xl font-bold tracking-tight text-alf">ALF</span>
      <span
        className={`font-display text-sm font-semibold tracking-[0.2em] ${
          invert ? 'text-white/80' : 'text-steel-500'
        }`}
      >
        ENGINEERING
      </span>
    </Link>
  )
}
