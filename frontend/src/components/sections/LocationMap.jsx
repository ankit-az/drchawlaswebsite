import { MapPin, Navigation, Phone, Clock } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import { CLINIC } from "../../constants/clinic";
import { mapEmbedUrl, directionsLink, telLink } from "../../utils/contact";

export default function LocationMap({ className = "" }) {
  if (!CLINIC.address) return null;

  return (
    <section id="location" className={`scroll-mt-32 py-20 sm:py-28 ${className}`}>
      <Container>
        <SectionHeading
          eyebrow="Find us"
          title="Visit the clinic"
          intro={`In-clinic consultations take place at ${CLINIC.area}. Prefer to stay home? Ask for an online consultation.`}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12" data-reveal>
          {/* Details card */}
          <div className="flex flex-col rounded-[2rem] border border-line bg-surface p-7 shadow-soft sm:p-8 lg:col-span-4">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary text-white">
              <MapPin className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-semibold">{CLINIC.name}</h3>
            <address className="mt-3 text-lg text-ink-muted not-italic">{CLINIC.address}</address>

            <dl className="mt-6 space-y-4 border-t border-line pt-6">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-sm text-ink-muted">Call before visiting</dt>
                  <dd>
                    <a href={telLink} className="rounded font-semibold text-ink hover:text-primary">
                      {CLINIC.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
              {CLINIC.hours.length > 0 && (
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <dt className="text-sm text-ink-muted">Clinic hours</dt>
                    {CLINIC.hours.map((h) => (
                      <dd key={h.days} className="font-medium">
                        {h.days}: <span className="font-normal text-ink-muted">{h.time}</span>
                      </dd>
                    ))}
                  </div>
                </div>
              )}
            </dl>

            <div className="mt-8 lg:mt-auto lg:pt-8">
              <Button href={directionsLink} className="w-full">
                <Navigation className="size-4" aria-hidden="true" />
                Get directions
              </Button>
            </div>
          </div>

          {/* Map. Space is reserved up front so the page doesn't jump while it loads. */}
          <div className="relative min-h-80 overflow-hidden rounded-[2rem] border border-line bg-sand shadow-soft sm:min-h-[26rem] lg:col-span-8">
            <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-ink-muted">
              <MapPin className="size-8 animate-pulse" />
            </div>
            <iframe
              title={`Map showing ${CLINIC.address}`}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
