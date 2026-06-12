import { MessageCircle } from 'lucide-react'

const PHONE = '910000000000' // replace with ALF procurement WhatsApp number
const MSG = encodeURIComponent('Hello ALF Engineering, I would like to discuss a chassis/assembly program.')

/** Floating WhatsApp action button (mobile-priority conversion). */
export default function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${PHONE}?text=${MSG}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-hover transition-transform hover:scale-105"
    >
      <MessageCircle size={26} />
    </a>
  )
}
