import { Quote } from 'lucide-react'

/** TestimonialCard — quote block. Props: testimonial { quote, author, role, company } */
export default function TestimonialCard({ testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-md border border-steel-800 bg-steel-800 p-7">
      <Quote className="text-alf" size={28} />
      <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-steel-200">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 border-t border-white/10 pt-4">
        <div className="font-semibold text-white">{testimonial.author}</div>
        <div className="text-sm text-steel-500">
          {testimonial.role} · {testimonial.company}
        </div>
      </figcaption>
    </figure>
  )
}
