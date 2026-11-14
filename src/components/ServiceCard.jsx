import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { whatsappUrl } from '../utils/contact'

function ServiceCard({ service, index = 0 }) {
  const { icon: Icon, title, description, enquiry } = service

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col rounded-3xl border border-forest/10 bg-cream p-7 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-xl hover:shadow-forest/10"
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-sage-soft text-forest transition-colors duration-300 group-hover:bg-forest group-hover:text-cream">
        <Icon className="size-6" strokeWidth={1.6} />
      </span>
      <h3 className="mt-6 text-xl font-medium">{title}</h3>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{description}</p>
      <a
        href={whatsappUrl(enquiry)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-forest underline-offset-4 hover:underline"
      >
        Enquire on WhatsApp
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        <span className="sr-only">about {title} (opens in a new tab)</span>
      </a>
    </motion.article>
  )
}

export default ServiceCard
