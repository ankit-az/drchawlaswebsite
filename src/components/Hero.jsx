import { motion } from 'framer-motion'
import { ArrowRight, CalendarCheck, Ear, Leaf, MessagesSquare, Phone, ShieldCheck } from 'lucide-react'
import Wrapper from './wraper'
import { whatsappUrl } from '../utils/contact'

const heroImage =
  'https://images.unsplash.com/photo-1725267882596-2d08e560b250?auto=format&fit=crop&w=1000&h=1250&q=80'

const highlights = [
  { icon: Ear, text: 'Time to listen to your concerns' },
  { icon: MessagesSquare, text: 'Clear explanation of every step' },
  { icon: Phone, text: 'Contact by WhatsApp, phone or email' },
]

const ease = [0.22, 1, 0.36, 1]

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 -right-40 size-152 rounded-full bg-sage/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-40 size-120 rounded-full bg-beige/70 blur-3xl" />

      <Wrapper className="relative grid items-center gap-16 pt-10 pb-20 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-16 lg:pb-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/60 px-4 py-1.5 text-sm font-medium text-forest backdrop-blur">
            <Leaf className="size-4" strokeWidth={1.75} />
            Homeopathic Healthcare Consultancy
          </span>

          <h1 className="mt-6 text-[2.6rem] leading-[1.06] font-medium tracking-tight sm:text-6xl xl:text-[4.4rem]">
            Thoughtful homeopathic care,{' '}
            <span className="font-normal text-forest/75 italic">beginning with a conversation.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Dr. Chawla&apos;s Healthcare is a homeopathic healthcare consultancy. We take the time to understand your
            health concerns, explain the consultation process clearly and help you decide on your next step.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl('Hello, I would like to book a homeopathic consultation.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <CalendarCheck className="size-5" />
              Book a Consultation
            </a>
            <a href="#services" className="btn btn-outline">
              Explore Services
              <ArrowRight className="size-4" />
            </a>
          </div>

          <ul className="mt-10 grid gap-4 border-t border-forest/10 pt-8 sm:grid-cols-3 sm:gap-5">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm leading-snug text-ink/80">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sage-soft text-forest">
                  <Icon className="size-4" />
                </span>
                <span className="pt-1">{text}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-t-[999px] rounded-b-4xl bg-sage-soft shadow-2xl shadow-forest/20 ring-1 ring-forest/10">
            <img
              src={heroImage}
              alt="Homeopathic medicine bottles and white globules beside fresh wildflowers on a wooden table"
              width="1000"
              height="1250"
              fetchPriority="high"
              className="aspect-4/5 w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-forest-deep/35 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease }}
            className="absolute right-4 -bottom-7 left-4 flex items-center gap-4 rounded-2xl bg-cream/95 p-4 shadow-xl shadow-forest/10 ring-1 ring-forest/10 backdrop-blur sm:right-auto sm:-left-6 sm:max-w-xs"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest text-cream">
              <ShieldCheck className="size-5" />
            </span>
            <p className="text-sm leading-snug text-ink">
              <strong className="block font-semibold text-forest">Consultation first</strong>
              Guidance is given only after a personal consultation.
            </p>
          </motion.div>
        </motion.div>
      </Wrapper>
    </section>
  )
}

export default Hero
