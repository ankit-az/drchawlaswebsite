import Container from "./Container";
import BotanicalArt from "./BotanicalArt";

export default function PageHeader({ eyebrow, title, intro }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-sand">
      <BotanicalArt className="pointer-events-none absolute -right-8 -bottom-24 h-[150%] text-primary/10" />
      <Container className="animate-rise relative py-16 sm:py-24">
        {eyebrow && (
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-accent-ink uppercase">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-ink-muted sm:text-xl">{intro}</p>}
      </Container>
    </section>
  );
}
