import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { STEPS } from "../../constants/content";

export default function ProcessSteps() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Your visit"
          title="What to expect"
          intro="A clear, simple path from your first call to feeling better."
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* connecting line (desktop) */}
          <span aria-hidden="true" className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-line lg:block" />
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative text-center" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="relative mx-auto flex size-14 items-center justify-center rounded-full border border-line bg-canvas font-serif text-xl font-semibold text-primary shadow-soft">
                {i + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-ink-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
