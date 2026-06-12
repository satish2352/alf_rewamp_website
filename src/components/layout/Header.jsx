import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Menu } from 'lucide-react'
import { mainNav } from '@/data/nav'
import { cn } from '@/utils/cn'
import Button from '@/components/ui/Button'
import Logo from './Logo'
import MegaMenu from './MegaMenu'
import MobileDrawer from './MobileDrawer'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [activeMega, setActiveMega] = useState(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mega menu on route change
  useEffect(() => setActiveMega(null), [pathname])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-colors duration-200',
        scrolled ? 'border-b border-steel-200 bg-white/95 backdrop-blur' : 'bg-white',
      )}
      onMouseLeave={() => setActiveMega(null)}
    >
      <div className="container flex h-[72px] items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <div
              key={item.label}
              onMouseEnter={() => setActiveMega(item.mega || null)}
            >
              <Link
                to={item.to}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-semibold text-charcoal transition-colors hover:text-alf',
                  pathname.startsWith(item.to) && item.to !== '/' && 'text-alf',
                )}
              >
                {item.label}
              </Link>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button to="/request-quote" size="sm" className="hidden sm:inline-flex">
            Request a Quote
          </Button>
          <button
            onClick={() => setDrawer(true)}
            aria-label="Open menu"
            className="rounded-md p-2 text-charcoal lg:hidden"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {activeMega && <MegaMenu type={activeMega} onNavigate={() => setActiveMega(null)} />}
      </AnimatePresence>

      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
    </header>
  )
}
