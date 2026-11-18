import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarCheck,
  ClipboardList,
  Ear,
  MessageCircle,
  MessagesSquare,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from 'lucide-react'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import MedicineCard from '../components/MedicineCard'
import ContactCTA from '../components/ContactCTA'
import Wrapper from '../components/wraper'
import { services } from '../data/services'
import { medicineForms } from '../data/medicines'
import { whatsappUrl } from '../utils/contact'

const aboutImage =
  'https://images.unsplash.com/photo-1564316911608-6b51e3a3cf3d?auto=format&fit=crop&w=1200&h=960&q=80'

const ease = [0.22, 1, 0.36, 1]

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease },
}

const revealWithDelay = (index) => ({ ...reveal, transition: { ...reveal.transition, delay: index * 0.08 } })

const reasons = [
  {
    icon: Ear,
    title: 'We listen first',
    text: 'Your concerns are heard in full before any guidance is discussed.',
  },
  {
    icon: MessagesSquare,
    title: 'Clear communication',
    text: 'Consultations, medicines and next steps are explained in plain, simple language.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible information',
    text: 'Educational content is kept separate from personal medical advice, and we never promise guaranteed results.',
  },
  {
    icon: MessageCircle,
    title: 'Easy to reach',
    text: 'Contact us on WhatsApp, by phone or by email, whichever suits you best.',
  },
]

const steps = [
  {
    icon: MessageCircle,
    title: 'Get in touch',
    text: 'Contact us on WhatsApp, by phone or by email to make your enquiry.',
  },
  {
    icon: CalendarCheck,
    title: 'Arrange a time',
    text: 'We confirm consultation availability and share any details you need beforehand.',
  },
  {
    icon: Stethoscope,
    title: 'Your consultation',
    text: 'Discuss your health concerns and history with the consultant in detail.',
  },
  {
    icon: ClipboardList,
    title: 'Guidance & follow-up',
    text: 'Receive guidance on next steps, with follow-up consultations where advised.',
  },
]

function SectionHeading({ eyebrow, title, children, light = false, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow ${light ? 'text-sage' : ''}`}>{eyebrow}</p>
      <h2
        className={`mt-4 text-3xl leading-tight font-medium tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-cream' : ''
        }`}
      >
        {title}
      </h2>
      {children && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-cream/75' : 'text-muted'}`}>{children}</p>
      )}
    </div>
  )
}

function Home() {
  return (
    <>
      <Hero />

      <section id="about" className="py-20 sm:py-28">
        <Wrapper className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div {...reveal} className="relative">
            <div className="overflow-hidden rounded-4xl bg-sage-soft shadow-xl shadow-forest/10">
              <img
                src={aboutImage}
                alt="Rows of small labelled homeopathic remedy vials arranged in a wooden case"
                width="1200"
                height="960"
                loading="lazy"
                className="aspect-5/4 w-full object-cover"
              />
            </div>
            <div className="absolute right-4 -bottom-8 max-w-68 rounded-2xl bg-beige p-5 shadow-lg shadow-forest/10 sm:-right-6 sm:max-w-xs">
              <p className="font-heading text-lg leading-snug text-forest">
                Listen carefully, explain clearly and respect every patient&apos;s choices.
              </p>
              <p className="mt-2 text-xs font-semibold tracking-[0.16em] text-forest/80 uppercase">Our approach</p>
            </div>
          </motion.div>

          <motion.div {...reveal}>
            <SectionHeading eyebrow="About Us" title="A consultancy built on care, clarity and trust.">
              Dr. Chawla&apos;s Healthcare is a homeopathic healthcare consultancy. Our aim is to give every visitor
              reliable information, an unhurried conversation and a clear understanding of how homeopathic consultation
              works.
            </SectionHeading>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-dashed border-forest/25 bg-white/60 p-5">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sage-soft text-forest">
                <UserRound className="size-7" strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-heading text-lg text-forest">Dr. Chawla</p>
                <p className="text-sm text-muted">Homeopathic Consultant</p>
                <p className="mt-3 rounded-lg bg-beige-soft px-3 py-2 text-sm text-ink/80">
                  <strong className="font-semibold">Placeholder:</strong> qualifications, registration details and
                  experience will be added after verification.
                </p>
              </div>
            </div>

            <Link to="/about" className="btn btn-outline mt-8">
              Learn more about us
              <ArrowRight className="size-4" />
            </Link>
          </motion.div>
        </Wrapper>
      </section>

      <section id="services" className="bg-beige-soft py-20 sm:py-28">
        <Wrapper>
          <motion.div {...reveal} className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Our Services" title="Healthcare services, explained simply.">
              An overview of how we can help. Please contact us to confirm availability and consultation details.
            </SectionHeading>
            <Link to="/services" className="btn btn-outline shrink-0 self-start lg:self-auto">
              View all services
              <ArrowRight className="size-4" />
            </Link>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </Wrapper>
      </section>

      <section id="medicines" className="py-20 sm:py-28">
        <Wrapper>
          <motion.div {...reveal} className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Homeopathic Medicines" title="Understanding homeopathic medicines.">
              Learn about the common forms in which homeopathic medicines are prepared. This information is educational
              and is not a prescription.
            </SectionHeading>
            <Link to="/medicines" className="btn btn-outline shrink-0 self-start lg:self-auto">
              Explore medicine information
              <ArrowRight className="size-4" />
            </Link>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {medicineForms.map((medicine, index) => (
              <MedicineCard key={medicine.id} medicine={medicine} index={index} />
            ))}
          </div>

          <motion.div
            {...reveal}
            className="mt-8 flex items-start gap-3 rounded-2xl bg-sage-soft/70 px-5 py-4 text-sm leading-relaxed text-ink/85"
          >
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-forest" />
            <p>
              <strong className="font-semibold text-forest">Important:</strong> please do not start, stop or change any
              medicine based on information from this website. Always consult a qualified healthcare professional.
            </p>
          </motion.div>
        </Wrapper>
      </section>

      <section id="why-us" className="relative overflow-hidden bg-forest py-20 sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 size-128 rounded-full border border-cream/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-20 size-88 rounded-full border border-cream/10" />

        <Wrapper className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div {...reveal} className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading light eyebrow="Why Choose Us" title="Care that is careful, clear and honest.">
              Good healthcare starts with trust. That means listening properly, explaining clearly and never overstating
              what any treatment can do.
            </SectionHeading>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-8">
              <MessageCircle className="size-5" />
              Talk to us
            </a>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                {...revealWithDelay(index)}
                className="rounded-3xl bg-cream/5 p-7 ring-1 ring-cream/10 transition-colors duration-300 hover:bg-cream/10"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-sage/20 text-sage">
                  <Icon className="size-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 text-xl font-medium text-cream">{title}</h3>
                <p className="mt-3 leading-relaxed text-cream/75">{text}</p>
              </motion.div>
            ))}
          </div>
        </Wrapper>
      </section>

      <section id="process" className="py-20 sm:py-28">
        <Wrapper>
          <motion.div {...reveal}>
            <SectionHeading center eyebrow="Consultation Process" title="How a consultation works.">
              A simple, step-by-step process, so you always know what to expect.
            </SectionHeading>
          </motion.div>

          <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:before:absolute lg:before:inset-x-[12.5%] lg:before:top-7 lg:before:h-px lg:before:bg-forest/15">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <motion.li key={title} {...revealWithDelay(index)} className="relative text-center">
                <span className="relative mx-auto grid size-14 place-items-center rounded-full bg-forest text-cream shadow-lg shadow-forest/20 ring-8 ring-cream">
                  <Icon className="size-6" strokeWidth={1.6} />
                </span>
                <span className="mt-5 block text-xs font-semibold tracking-[0.2em] text-muted uppercase">
                  Step {index + 1}
                </span>
                <h3 className="mt-2 text-xl font-medium">{title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted">{text}</p>
              </motion.li>
            ))}
          </ol>

          <motion.div {...reveal} className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={whatsappUrl('Hello, I would like to start a consultation enquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle className="size-5" />
              Start your enquiry
            </a>
            <Link to="/consultation" className="btn btn-outline">
              Consultation details
              <ArrowRight className="size-4" />
            </Link>
          </motion.div>
        </Wrapper>
      </section>

      <ContactCTA />
    </>
  )
}

export default Home
