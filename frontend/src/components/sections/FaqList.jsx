import { ChevronDown } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { FAQS } from "../../constants/content";

// Native <details> gives keyboard and screen-reader support out of the box.
export default function FaqList() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="Questions" title="Good to know before you visit" />
        </div>
        <div className="divide-y divide-line border-y border-line lg:col-span-8" data-reveal>
          {FAQS.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-[transform,background-color] duration-200 group-open:rotate-180 group-open:bg-primary-soft">
                  <ChevronDown className="size-4 text-primary" aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-ink-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
