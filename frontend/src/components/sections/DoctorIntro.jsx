import { ArrowRight, BadgeCheck } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import SectionHeading from "../common/SectionHeading";
import BotanicalArt from "../common/BotanicalArt";
import { CLINIC } from "../../constants/clinic";

function Portrait() {
  if (CLINIC.doctorPhoto) {
    return (
      <img
        src={CLINIC.doctorPhoto}
        alt={CLINIC.doctor}
        loading="lazy"
        className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lift"
      />
    );
  }
  // Monogram until a photo is added (CLINIC.doctorPhoto).
  return (
    <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-[2rem] bg-sand shadow-soft">
      <BotanicalArt className="absolute -bottom-6 -left-10 h-[80%] text-primary/15" />
      <div className="relative flex size-40 items-center justify-center rounded-full bg-primary font-serif text-6xl text-accent-soft shadow-lift">
        JC
      </div>
    </div>
  );
}

export default function DoctorIntro({ showLink = true }) {
  const credentials = [CLINIC.qualifications, CLINIC.experienceYears && `${CLINIC.experienceYears} years of practice`]
    .filter(Boolean);

  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none" data-reveal>
          <Portrait />
          <div className="absolute -right-3 -bottom-5 rounded-2xl border border-line bg-surface px-5 py-4 shadow-lift sm:-right-6">
            <p className="font-serif text-lg font-semibold">{CLINIC.doctor}</p>
            <p className="text-sm text-ink-muted">{credentials[0] || "Homeopathic physician"}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="Meet your doctor"
            title={`Care led by ${CLINIC.doctor}`}
            intro="Every consultation starts with listening. Dr. Chawla takes the time to understand your complaint, your history and how you live, then prescribes remedies for you as an individual."
          />

          <ul className="mt-8 space-y-4" data-reveal>
            {[
              "Detailed case-taking at the first visit",
              "Remedies matched to your individual symptoms",
              "Practical advice on diet, sleep and routine",
              "Regular follow-ups to review progress",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="text-ink">{item}</span>
              </li>
            ))}
          </ul>

          {credentials.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2" data-reveal>
              {credentials.map((c) => (
                <span key={c} className="rounded-full bg-accent-soft px-4 py-1.5 text-sm font-semibold text-accent-ink">
                  {c}
                </span>
              ))}
            </div>
          )}

          {showLink && (
            <div className="mt-10" data-reveal>
              <Button to="/about" variant="secondary">
                More about the clinic
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
