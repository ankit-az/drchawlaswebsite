import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../utils/contact'

function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4 }}
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-3 sm:right-6 sm:bottom-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-forest-deep px-4 py-2 text-sm font-medium text-cream opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
      <span className="grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg shadow-forest/30 ring-4 ring-cream transition-transform duration-300 group-hover:scale-105">
        <MessageCircle className="size-7" strokeWidth={1.75} />
      </span>
    </motion.a>
  )
}

export default WhatsAppButton
