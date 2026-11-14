import { motion } from 'framer-motion'

function MedicineCard({ medicine, index = 0 }) {
  const { icon: Icon, name, tag, description } = medicine

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col rounded-3xl bg-white/70 p-7 ring-1 ring-forest/10 transition-[translate,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-forest/10"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="grid size-12 place-items-center rounded-full bg-beige text-forest">
          <Icon className="size-6" strokeWidth={1.6} />
        </span>
        <span className="rounded-full bg-sage-soft px-3 py-1 text-xs font-semibold text-forest">{tag}</span>
      </div>
      <h3 className="mt-6 text-xl font-medium">{name}</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{description}</p>
    </motion.article>
  )
}

export default MedicineCard
