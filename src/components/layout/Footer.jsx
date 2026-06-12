import { Link } from 'react-router-dom'
import { Linkedin, Youtube, Mail, Phone, ShieldCheck } from 'lucide-react'
import { capabilities, products } from '@/data/nav'
import Button from '@/components/ui/Button'

const linkClass = 'text-sm text-steel-200/80 hover:text-white transition-colors'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Company */}
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-alf">ALF</span>
            <span className="font-display text-xs font-semibold tracking-[0.2em] text-white/70">
              ENGINEERING
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-steel-200/80">
            Tier-1 manufacturer of automotive chassis frames and assemblies. Engineered with
            our customers, built to OEM precision.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="LinkedIn" className="rounded-md bg-steel-800 p-2 hover:bg-alf">
              <Linkedin size={18} />
            </a>
            <a href="#" aria-label="YouTube" className="rounded-md bg-steel-800 p-2 hover:bg-alf">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Capabilities */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">Capabilities</h3>
          <ul className="mt-4 space-y-2">
            {capabilities.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/capabilities/${c.slug}`} className={linkClass}>{c.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Products */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">Products</h3>
          <ul className="mt-4 space-y-2">
            {products.map((p) => (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`} className={linkClass}>{p.title}</Link>
              </li>
            ))}
            <li><Link to="/industries" className={linkClass}>Industries We Serve</Link></li>
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">Connect</h3>
          <ul className="mt-4 space-y-3 text-sm text-steel-200/80">
            <li>Nashik HQ & Design Centre<br />Talegaon · Khed City Plants</li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-alf" /> +91 00000 00000
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-alf" /> info@alfengineering.com
            </li>
          </ul>
          <div className="mt-5 flex flex-col gap-2">
            <Button to="/request-quote" size="sm">Request a Quote</Button>
            <Link to="/supplier-registration" className="text-sm font-semibold text-amber-brand hover:underline">
              Supplier Registration →
            </Link>
          </div>
        </div>
      </div>

      {/* Badge row */}
      <div className="border-t border-white/10">
        <div className="container flex flex-wrap items-center gap-x-6 gap-y-2 py-4 text-xs text-steel-500">
          <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-alf" /> IATF 16949</span>
          <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-alf" /> ISO 9001</span>
          <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-alf" /> ISO 14001</span>
          <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-alf" /> ISO 45001</span>
          <span className="ml-auto">Certifications subject to confirmation with ALF.</span>
        </div>
      </div>

      {/* Legal */}
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-steel-500 sm:flex-row">
          <span>© {new Date().getFullYear()} ALF Engineering Pvt. Ltd. All rights reserved.</span>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
