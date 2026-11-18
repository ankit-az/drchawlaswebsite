import { Link } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Wrapper from './wraper'
import { BrandLogo } from './Navbar'
import { infoLinks, navLinks } from '../data/navigation'
import { contact, emailUrl, phoneUrl, whatsappUrl } from '../utils/contact'

const currentYear = new Date().getFullYear()

const linkClass = 'text-cream/75 transition-colors hover:text-cream'

function FooterHeading({ children }) {
  return <h2 className="font-body text-xs font-semibold tracking-[0.18em] text-sage uppercase">{children}</h2>
}

function Footer() {
  return (
    <footer className="bg-forest-deep text-cream/75">
      <Wrapper className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] lg:gap-10 lg:py-20">
        <div>
          <BrandLogo inverse />
          <p className="mt-6 max-w-sm leading-relaxed">
            A homeopathic healthcare consultancy offering personal consultations and educational information about
            homeopathic healthcare.
          </p>
        </div>

        <div>
          <FooterHeading>Explore</FooterHeading>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Information</FooterHeading>
          <ul className="mt-5 space-y-3">
            {infoLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Contact</FooterHeading>
          <ul className="mt-5 space-y-4">
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-3 ${linkClass}`}>
                <MessageCircle className="size-4 shrink-0 text-sage" />
                WhatsApp: {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={phoneUrl} className={`flex items-center gap-3 ${linkClass}`}>
                <Phone className="size-4 shrink-0 text-sage" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={emailUrl} className={`flex items-center gap-3 break-all ${linkClass}`}>
                <Mail className="size-4 shrink-0 text-sage" />
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sage" />
              {contact.address}
            </li>
          </ul>
        </div>
      </Wrapper>

      <div className="border-t border-cream/10">
        <Wrapper className="flex flex-col gap-3 pt-6 pb-24 text-sm sm:pb-6 md:flex-row md:items-center md:justify-between">
          <p>&copy; {currentYear} Dr. Chawla&apos;s Healthcare. All rights reserved.</p>
          <p className="text-cream/60">
            Website information is educational and is not a substitute for professional medical advice.
          </p>
        </Wrapper>
      </div>
    </footer>
  )
}

export default Footer
