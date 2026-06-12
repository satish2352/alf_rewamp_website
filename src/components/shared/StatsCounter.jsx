import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/**
 * StatsCounter — animated count-up number.
 * Props: value (number), suffix (string), label (string), duration (ms)
 */
export default function StatsCounter({ value, suffix = '', label, duration = 1600 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf
    let start
    const animate = (t) => {
      if (start === undefined) start = t
      const progress = Math.min((t - start) / duration, 1)
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration])

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl font-bold md:text-5xl">
        {display.toLocaleString()}
        {suffix}
      </div>
      <div className="mx-auto mt-2 h-0.5 w-10 bg-alf" />
      <div className="mt-3 text-sm text-steel-500">{label}</div>
    </div>
  )
}
