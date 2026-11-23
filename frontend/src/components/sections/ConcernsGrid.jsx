import { ArrowRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import { CONCERNS } from "../../constants/content";

export default function ConcernsGrid({ limit, heading = true, className = "bg-sand" }) {
  const list = limit ? CONCERNS.slice(0, limit) : CONCERNS;

  return (
    <section className={`py-20 sm:py-28 ${className}`}>
      <Container>
        {heading && (
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="What we help with"
              title="Care for everyday and long-standing concerns"
              intro="People consult a homeopath for many reasons. These are some of the areas Dr. Chawla commonly sees."
            />
            {limit && (
              <Button to="/treatments" variant="secondary" className="self-start md:self-auto" data-reveal>
                All treatments
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        )}

        <ul className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${heading ? "mt-14" : ""}`}>
          {list.map(({ icon: Icon, title, items }, i) => (
            <li
              key={title}
              data-reveal
              style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              className="group rounded-3xl border border-line bg-surface p-7 transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lift"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-ink-muted">{items.join(" · ")}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
