/**
 * Marquee — infinite horizontal scroll of OEM customer names/logos.
 * Props: items (string[])
 */
export default function Marquee({ items }) {
  const loop = [...items, ...items]
  return (
    <div className="group relative overflow-hidden">
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-charcoal to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-charcoal to-transparent" />
      <div className="flex w-max animate-marquee gap-12 group-hover:[animation-play-state:paused]">
        {loop.map((name, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-display text-xl font-semibold text-white/40 transition-colors hover:text-white/80"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}
