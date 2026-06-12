import { useState } from 'react'
import { MapPin, Phone, ShieldCheck, X } from 'lucide-react'

export default function AnnouncementBar() {
  const [open, setOpen] = useState(true)
  if (!open) return null
  return (
    <div className="relative bg-charcoal text-white">
      <div className="container flex h-9 items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-1.5 sm:flex">
            <MapPin size={13} className="text-alf" /> Nashik · Talegaon · Khed City
          </span>
          <span className="hidden items-center gap-1.5 md:flex">
            <ShieldCheck size={13} className="text-alf" /> IATF 16949 · ISO 9001
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a href="tel:+910000000000" className="flex items-center gap-1.5 hover:text-alf">
            <Phone size={13} /> +91 00000 00000
          </a>
          <a href="#" className="hidden font-semibold text-amber-brand hover:underline sm:inline">
            Supplier Portal
          </a>
          <button
            onClick={() => setOpen(false)}
            aria-label="Dismiss announcement"
            className="text-steel-500 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
