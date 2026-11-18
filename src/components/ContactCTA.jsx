import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Wrapper from './wraper'
import { contact, contactIsPlaceholder, emailUrl, phoneUrl, whatsappUrl } from '../utils/contact'

const channels = [
  { icon: MessageCircle, label: 'WhatsApp', value: contact.phoneDisplay, href: whatsappUrl(), external: true },
  { icon: Phone, label: 'Call us', value: contact.phoneDisplay, href: phoneUrl },
  { icon: Mail, label: 'Email', value: contact.email, href: emailUrl },
]

function ContactCTA() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <Wrapper>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-4xl bg-forest px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 -left-32 size-104 rounded-full border border-cream/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-16 size-72 rounded-full border border-cream/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-32 size-88 rounded-full bg-sage/15 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="eyebrow text-sage">Get in Touch</p>
              <h2 className="mt-4 text-3xl leading-tight font-medium tracking-tight text-cream sm:text-5xl">
                Have a question? <span className="font-normal text-sage italic">Let&apos;s talk.</span>
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/75">
                Reach out to ask about consultations, availability or anything you have read on this website. We will
                reply as soon as we can.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                  <MessageCircle className="size-5" />
                  Chat on WhatsApp
                </a>
                <a href={phoneUrl} className="btn btn-ghost-light">
                  <Phone className="size-4" />
                  Call Now
                </a>
              </div>
            </div>

            <ul className="space-y-3">
              {channels.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group flex items-center gap-4 rounded-2xl bg-cream/5 p-4 ring-1 ring-cream/10 transition-colors hover:bg-cream/10"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage/20 text-sage">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-[0.16em] text-sage uppercase">{label}</span>
                      <span className="block truncate font-medium text-cream">{value}</span>
                    </span>
                    <ArrowUpRight className="ml-auto size-5 shrink-0 text-cream/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cream" />
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-4 rounded-2xl p-4 ring-1 ring-cream/10">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage/20 text-sage">
                  <MapPin className="size-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold tracking-[0.16em] text-sage uppercase">Address</span>
                  <span className="block font-medium text-cream">{contact.address}</span>
                </span>
              </li>
            </ul>

            {contactIsPlaceholder && (
              <p className="text-sm text-cream/60 lg:col-span-2">
                Note: the contact details shown are placeholders and will be updated once verified.
              </p>
            )}
          </div>
        </motion.div>
      </Wrapper>
    </section>
  )
}

export default ContactCTA
