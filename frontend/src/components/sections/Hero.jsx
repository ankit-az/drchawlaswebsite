import { ArrowRight, Building2, Video, Users, Phone } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import BotanicalArt from "../common/BotanicalArt";
import { WhatsAppIcon } from "../common/BrandIcons";
import { CLINIC } from "../../constants/clinic";
import { telLink, whatsappLink } from "../../utils/contact";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_10%,var(--color-accent-soft),transparent_70%),radial-gradient(50%_45%_at_0%_100%,var(--color-primary-soft),transparent_70%)]"
      />

      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="animate-rise lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium text-ink-muted shadow-soft">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            {CLINIC.specialty} &middot; {CLINIC.doctor}
          </p>

          <h1 className="mt-6 text-[2.6rem] font-semibold tracking-tight sm:text-6xl">
            Gentle healing, <span className="text-primary italic">made personal.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-ink-muted sm:text-xl">
            Homeopathic care that looks at the whole you: your symptoms, lifestyle and temperament. Remedies are
            chosen for you alone, for children, adults and elders.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/book" size="lg">
              Book appointment
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href={whatsappLink()} variant="secondary" size="lg">
              <WhatsAppIcon className="size-4 text-primary" />
              Chat on WhatsApp
            </Button>
          </div>

          <a
            href={telLink}
            className="mt-7 inline-flex items-center gap-3 rounded-lg text-ink-muted transition-colors hover:text-ink"
          >
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary-soft text-primary">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            <span>
              Prefer to talk? Call <span className="font-semibold text-ink">{CLINIC.phoneDisplay}</span>
            </span>
          </a>
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-6 lg:pl-6">
          <div className="animate-rise relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] bg-primary shadow-lift [animation-delay:120ms] sm:aspect-[5/5.4] lg:max-w-none">
            {CLINIC.doctorPhoto ? (
              <img
                src={CLINIC.doctorPhoto}
                alt={CLINIC.doctor}
                className="absolute inset-0 size-full object-cover"
                fetchPriority="high"
              />
            ) : (
              <>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(80%_60%_at_70%_20%,rgb(255_255_255/0.14),transparent_70%)]"
                />
                <BotanicalArt className="absolute top-6 right-2 h-[78%] text-accent-soft/45" />
                <div className="absolute top-10 left-8 max-w-[14rem] text-white sm:top-12 sm:left-10">
                  <p className="font-serif text-5xl leading-none text-accent-soft">&ldquo;</p>
                  <p className="font-serif text-2xl leading-snug sm:text-[1.7rem]">
                    Treat the person, not only the disease.
                  </p>
                </div>
              </>
            )}

            {/* Consultation card */}
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-surface p-5 shadow-lift sm:inset-x-6 sm:bottom-6">
              <p className="text-sm font-semibold text-ink">Consultations available</p>
              <ul className="mt-3 grid grid-cols-2 gap-3">
                <li className="flex items-center gap-3 rounded-xl bg-sand p-3">
                  <Building2 className="size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm font-medium">In clinic</span>
                </li>
                <li className="flex items-center gap-3 rounded-xl bg-sand p-3">
                  <Video className="size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm font-medium">Online</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="animate-rise absolute -top-4 left-0 hidden items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-lift [animation-delay:260ms] sm:flex lg:-left-2">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent-ink">
              <Users className="size-5" aria-hidden="true" />
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-semibold">For the whole family</span>
              <span className="text-ink-muted">Children to elders</span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
