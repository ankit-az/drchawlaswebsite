import { Phone, ArrowRight } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import BotanicalArt from "../common/BotanicalArt";
import { CLINIC } from "../../constants/clinic";
import { telLink } from "../../utils/contact";

export default function CtaBand({ title = "Ready to start feeling better?" }) {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div
          className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-white sm:px-12 sm:py-20"
          data-reveal
        >
          <BotanicalArt className="pointer-events-none absolute -bottom-16 -left-10 h-[130%] text-white/[0.08]" />
          <BotanicalArt className="pointer-events-none absolute -top-16 -right-10 h-[130%] rotate-180 text-white/[0.08]" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold text-white sm:text-5xl">{title}</h2>
            <p className="mt-5 text-lg text-white/80">
              Book a consultation with {CLINIC.doctor}, in clinic or online.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button to="/book" variant="light" size="lg">
                Book appointment
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button href={telLink} variant="outlineLight" size="lg">
                <Phone className="size-4" aria-hidden="true" />
                {CLINIC.phoneDisplay}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
