import { Link } from "react-router-dom";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import Container from "../common/Container";
import Logo from "../common/Logo";
import { FacebookIcon, WhatsAppIcon } from "../common/BrandIcons";
import { CLINIC } from "../../constants/clinic";
import { telLink, whatsappLink, directionsLink } from "../../utils/contact";
import { NAV_LINKS } from "../../constants/navigation";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-ink text-white/80">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-5 max-w-sm leading-relaxed">
            Gentle, individualised homeopathic care with {CLINIC.doctor}, for every member of your family.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={CLINIC.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook page (opens in a new tab)"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white/10"
            >
              <FacebookIcon />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp (opens in a new tab)"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white/10"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-sans text-sm font-semibold tracking-wide text-white uppercase">Explore</h2>
          <ul className="mt-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="inline-flex min-h-10 items-center rounded hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/book" className="inline-flex min-h-10 items-center rounded hover:text-white">
                Book appointment
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-sans text-sm font-semibold tracking-wide text-white uppercase">Get in touch</h2>
          <ul className="mt-4 space-y-4">
            <li>
              <a href={telLink} className="group flex items-start gap-3 rounded">
                <Phone className="mt-0.5 size-5 shrink-0 text-accent-soft" aria-hidden="true" />
                <span>
                  <span className="block text-sm text-white/60">Call or WhatsApp</span>
                  <span className="font-semibold text-white group-hover:underline">{CLINIC.phoneDisplay}</span>
                </span>
              </a>
            </li>
            {CLINIC.email && (
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-accent-soft" aria-hidden="true" />
                <a href={`mailto:${CLINIC.email}`} className="rounded hover:text-white">
                  {CLINIC.email}
                </a>
              </li>
            )}
            {CLINIC.address && (
              <li>
                <a href={directionsLink} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 rounded">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-accent-soft" aria-hidden="true" />
                  <span>
                    <span className="block text-sm text-white/60">Visit the clinic</span>
                    <span className="text-white group-hover:underline">{CLINIC.address}</span>
                  </span>
                </a>
              </li>
            )}
            {CLINIC.hours.length > 0 && (
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-accent-soft" aria-hidden="true" />
                <span>
                  {CLINIC.hours.map((h) => (
                    <span key={h.days} className="block">
                      <span className="text-white">{h.days}:</span> {h.time}
                    </span>
                  ))}
                </span>
              </li>
            )}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {CLINIC.name}
          </p>
          <p className="max-w-xl md:text-right">
            Homeopathic care does not replace emergency treatment. In a medical emergency, call 112 or visit your nearest
            hospital.
          </p>
        </Container>
      </div>
    </footer>
  );
}
