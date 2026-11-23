import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import { FacebookIcon } from "../common/BrandIcons";
import { LeafMark } from "../common/Logo";
import { CLINIC } from "../../constants/clinic";

export default function FacebookSection({ className = "pb-20 sm:pb-28" }) {
  return (
    <section className={className}>
      <Container>
        <div
          className="grid items-center gap-8 rounded-[2rem] border border-line bg-surface p-8 shadow-soft sm:p-12 md:grid-cols-[1fr_auto]"
          data-reveal
        >
          <div className="flex items-start gap-5">
            <LeafMark className="hidden size-14 shrink-0 sm:block" />
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">Follow us on Facebook</h2>
              <p className="mt-3 max-w-xl text-ink-muted">
                Health tips, clinic updates and notices about timings, shared on the {CLINIC.name} page.
              </p>
            </div>
          </div>
          <a
            href={CLINIC.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1877F2] px-6 font-semibold text-white transition-[filter,box-shadow] duration-200 hover:shadow-lift hover:brightness-95"
          >
            <FacebookIcon className="size-5" />
            Visit our page
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
