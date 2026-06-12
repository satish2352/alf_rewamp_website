import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/utils/cn'

const inquiryTypes = ['RFQ / Quote', 'Supplier / Vendor', 'Careers', 'General']
const segments = ['SUV / MPV', 'Pickups', 'Light Commercial', 'Small Commercial', 'Three-Wheelers', 'EV Platform', 'Other']

/**
 * ContactForm — shared base for contact / quote / supplier flows.
 * Props: variant ('contact' | 'quote' | 'supplier'), onSubmit (async) — defaults to mock.
 */
export default function ContactForm({ variant = 'contact', onSubmit }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()
  const [done, setDone] = useState(false)

  const submit = async (data) => {
    // Wire to services/contactService -> POST /api/contact|quote|supplier
    if (onSubmit) await onSubmit(data)
    else await new Promise((r) => setTimeout(r, 800))
    setDone(true)
    reset()
  }

  if (done) {
    return (
      <div className="rounded-md border border-steel-200 bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto text-alf" size={40} />
        <h3 className="mt-4 text-xl font-semibold">Thank you — message received</h3>
        <p className="mt-2 text-steel-500">
          Our engineering team responds within one business day. For active programs, your details
          are routed with priority.
        </p>
        <Button variant="ghost" className="mt-4" onClick={() => setDone(false)}>
          Send another message
        </Button>
      </div>
    )
  }

  const field = 'h-12 w-full rounded-lg border border-steel-200 bg-white px-4 text-sm outline-none transition-colors focus:border-alf'
  const errClass = 'border-alf'

  return (
    <form onSubmit={handleSubmit(submit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2" noValidate>
      <Input label="Full name *" error={errors.name}>
        <input className={cn(field, errors.name && errClass)} {...register('name', { required: 'Required' })} />
      </Input>
      <Input label="Company *" error={errors.company}>
        <input className={cn(field, errors.company && errClass)} {...register('company', { required: 'Required' })} />
      </Input>
      <Input label="Work email *" error={errors.email}>
        <input
          type="email"
          className={cn(field, errors.email && errClass)}
          {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
        />
      </Input>
      <Input label="Phone">
        <input className={field} {...register('phone')} />
      </Input>

      <Input label="Inquiry type">
        <select className={field} defaultValue={variant === 'quote' ? 'RFQ / Quote' : ''} {...register('inquiryType')}>
          <option value="" disabled>Select…</option>
          {inquiryTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </Input>
      <Input label="Vehicle segment">
        <select className={field} {...register('segment')}>
          <option value="">Select…</option>
          {segments.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Input>

      <Input label="Message *" error={errors.message} className="sm:col-span-2">
        <textarea
          rows={5}
          className={cn('w-full rounded-lg border border-steel-200 bg-white p-4 text-sm outline-none transition-colors focus:border-alf', errors.message && errClass)}
          {...register('message', { required: 'Required' })}
        />
      </Input>

      <label className="flex items-start gap-2 text-sm text-steel-500 sm:col-span-2">
        <input type="checkbox" className="mt-1" {...register('consent', { required: true })} />
        I agree to be contacted about my inquiry. Drawings are kept confidential (NDA on request).
      </label>
      {errors.consent && <p className="-mt-2 text-sm text-alf sm:col-span-2">Please accept to continue.</p>}

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : 'Send Message'}
        </Button>
      </div>
    </form>
  )
}

function Input({ label, error, className, children }) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-1.5 block text-sm font-semibold text-charcoal">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-alf">{error.message}</span>}
    </label>
  )
}
