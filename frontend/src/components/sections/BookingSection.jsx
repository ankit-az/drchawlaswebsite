import { Phone, MapPin, Clock } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { WhatsAppIcon, FacebookIcon } from "../common/BrandIcons";
import BookingForm from "./BookingForm";
import { CLINIC } from "../../constants/clinic";
import { telLink, whatsappLink, directionsLink } from "../../utils/contact";

function ContactRow({ icon: Icon, label, children, href, external }) {
  const content = (
    <>
      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-sm text-ink-muted">{label}</span>
        <span className="block text-lg font-semibold text-ink">{children}</span>
      </span>
    </>
  );
  return href ? (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-surface"
    >
      {content}
    </a>
  ) : (
    <div className="flex items-center gap-4 p-2">{content}</div>
  );
}

export default function BookingSection({ headingLevel = "h2", className = "" }) {
  return (
    <section id="book" className={`scroll-mt-32 py-20 sm:py-28 ${className}`}>
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            as={headingLevel}
            eyebrow="Book a consultation"
            title="We're a message away"
            intro="Call, WhatsApp or send the form. Whichever is easiest for you, we'll confirm your appointment."
          />

          <div className="mt-8 -mx-2 flex flex-col gap-3" data-reveal>
            <ContactRow icon={Phone} label="Call us" href={telLink}>
              {CLINIC.phoneDisplay}
            </ContactRow>
            <ContactRow icon={WhatsAppIcon} label="WhatsApp" href={whatsappLink()} external>
              Message {CLINIC.phoneDisplay}
            </ContactRow>
            <ContactRow icon={FacebookIcon} label="Facebook" href={CLINIC.facebook} external>
              Follow our page
            </ContactRow>
            {CLINIC.address && (
              <ContactRow icon={MapPin} label="Visit the clinic" href={directionsLink} external>
                {CLINIC.address}
              </ContactRow>
            )}
            {CLINIC.hours.length > 0 && (
              <ContactRow icon={Clock} label="Clinic hours">
                {CLINIC.hours.map((h) => (
                  <span key={h.days} className="block text-base font-medium">
                    {h.days}: <span className="font-normal text-ink-muted">{h.time}</span>
                  </span>
                ))}
              </ContactRow>
            )}
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <BookingForm />
        </div>
      </Container>
    </section>
  );
}
