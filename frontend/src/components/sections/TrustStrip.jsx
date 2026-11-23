import { Sprout, HandHeart, Users, CalendarCheck } from "lucide-react";
import Container from "../common/Container";

const ITEMS = [
  { icon: Sprout, title: "Individualised remedies", text: "Chosen for you, not only for the diagnosis" },
  { icon: HandHeart, title: "Unhurried consultations", text: "Time to understand your full history" },
  { icon: Users, title: "All ages", text: "Gentle care for children, adults and elders" },
  { icon: CalendarCheck, title: "Easy booking", text: "Call or WhatsApp to fix a time" },
];

export default function TrustStrip() {
  return (
    <section aria-label="Why patients choose us" className="border-y border-line bg-surface">
      <Container as="ul" className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="flex items-start gap-4" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-semibold text-ink">{title}</span>
              <span className="mt-0.5 block text-sm text-ink-muted">{text}</span>
            </span>
          </li>
        ))}
      </Container>
    </section>
  );
}
