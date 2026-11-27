import { useMemo, useState } from "react";
import { Construction, Info, Pill, RotateCw, SearchX } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import SearchField from "../components/common/SearchField";
import { WhatsAppIcon } from "../components/common/BrandIcons";
import MedicineCard from "../components/medicines/MedicineCard";
import useMedicines from "../hooks/useMedicines";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { MEDICINE_CATEGORIES } from "../constants/medicines";
import { CLINIC } from "../constants/clinic";
import { searchMedicines } from "../utils/medicines";
import { whatsappLink } from "../utils/contact";

const ALL = "all";

function chipClass(active) {
  return `inline-flex min-h-10 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition-colors duration-150 ${
    active ? "border-primary bg-primary text-white" : "border-line bg-surface text-ink hover:border-primary/40 hover:bg-primary-soft"
  }`;
}

function LoadingGrid() {
  return (
    <div role="status" aria-label="Loading medicines">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <li key={i} className="overflow-hidden rounded-3xl border border-line bg-surface">
            <div className="aspect-[4/3] animate-pulse bg-sand" />
            <div className="space-y-3 p-6">
              <div className="h-3 w-20 animate-pulse rounded bg-sand" />
              <div className="h-5 w-3/4 animate-pulse rounded bg-sand" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-sand" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Message({ icon: Icon, title, children, action }) {
  return (
    <div className="animate-rise flex flex-col items-center rounded-3xl border border-line bg-surface px-6 py-14 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-2xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-md text-ink-muted">{children}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export default function Medicines() {
  useDocumentTitle("Medicines");
  const { status, medicines, error, retry } = useMedicines();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);

  // Only offer categories that actually have medicines.
  const categories = useMemo(
    () => MEDICINE_CATEGORIES.filter((c) => medicines.some((m) => m.category === c.value)),
    [medicines]
  );
  const visible = useMemo(() => {
    const inCategory = category === ALL ? medicines : medicines.filter((m) => m.category === category);
    return searchMedicines(inCategory, query);
  }, [medicines, category, query]);

  const clearFilters = () => {
    setQuery("");
    setCategory(ALL);
  };

  let content;
  if (status === "disabled") {
    content = (
      <Message
        icon={Construction}
        title="Our online medicine list is under development"
        action={
          <Button href={whatsappLink("Hello, I'd like to ask about a medicine.")}>
            <WhatsAppIcon className="size-4" />
            Ask on WhatsApp
          </Button>
        }
      >
        Message us with the medicine you need and we&rsquo;ll tell you if it&rsquo;s available.
      </Message>
    );
  } else if (status === "loading") {
    content = <LoadingGrid />;
  } else if (status === "error") {
    content = (
      <Message
        icon={RotateCw}
        title="We couldn't load the medicines"
        action={
          <Button onClick={retry}>
            <RotateCw className="size-4" aria-hidden="true" />
            Try again
          </Button>
        }
      >
        {error}
      </Message>
    );
  } else if (medicines.length === 0) {
    content = (
      <Message
        icon={Pill}
        title="Our medicine list is on its way"
        action={
          <Button href={whatsappLink("Hello, I'd like to ask about a medicine.")}>
            <WhatsAppIcon className="size-4" />
            Ask on WhatsApp
          </Button>
        }
      >
        Looking for something specific? Message us and we&rsquo;ll tell you if it&rsquo;s available.
      </Message>
    );
  } else {
    content = (
      <>
        <div className="flex flex-col gap-5">
          <SearchField
            label="Search medicines"
            placeholder="Name, brand or potency"
            value={query}
            onChange={setQuery}
            className="max-w-md"
          />
          {categories.length > 1 && (
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              <button type="button" aria-pressed={category === ALL} onClick={() => setCategory(ALL)} className={chipClass(category === ALL)}>
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  aria-pressed={category === c.value}
                  onClick={() => setCategory(c.value)}
                  className={chipClass(category === c.value)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="mt-8 text-sm text-ink-muted" aria-live="polite">
          {visible.length === medicines.length
            ? `${medicines.length} ${medicines.length === 1 ? "medicine" : "medicines"}`
            : `Showing ${visible.length} of ${medicines.length}`}
        </p>

        {visible.length > 0 ? (
          <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((m) => (
              <MedicineCard key={m.id} medicine={m} />
            ))}
          </ul>
        ) : (
          <div className="mt-4">
            <Message
              icon={SearchX}
              title="No medicines match"
              action={
                <Button variant="secondary" onClick={clearFilters}>
                  Clear search and filters
                </Button>
              }
            >
              Try a different spelling, or message us on WhatsApp and we&rsquo;ll check for you.
            </Message>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Medicines"
        title="Homeopathic medicines from the clinic"
        intro="Tablets, dilutions, mother tinctures and more. Message us on WhatsApp to check availability or place an order."
      />
      <section className="py-14 sm:py-20">
        <Container>
          {content}

          <div className="mt-14 flex gap-4 rounded-2xl border border-line bg-surface p-6">
            <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-ink-muted">
              Please take homeopathic medicines as advised by {CLINIC.doctor}, especially for children, during
              pregnancy or alongside other treatment. Prices and stock can change; we&rsquo;ll confirm both on WhatsApp
              before you pay or visit.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
