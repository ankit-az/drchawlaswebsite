import Container from "../common/Container";
import BotanicalArt from "../common/BotanicalArt";
import { PRINCIPLES } from "../../constants/content";

export default function Principles() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-white sm:py-28">
      <BotanicalArt className="pointer-events-none absolute -top-10 -right-16 h-[120%] text-white/[0.07]" />
      <Container className="relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-accent-soft uppercase">
            <span aria-hidden="true" className="h-px w-6 bg-accent-soft" />
            Our approach
          </p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Homeopathy, practised with care and honesty
          </h2>
          <p className="mt-5 text-lg text-white/80">
            Two people with the same diagnosis may need different remedies. That&rsquo;s why every prescription here
            starts with understanding you.
          </p>
        </div>

        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} className="border-t border-white/20 pt-6" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <h3 className="text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-3 text-white/75">{p.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
