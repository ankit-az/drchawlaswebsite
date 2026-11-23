import { Info } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import Container from "../components/common/Container";
import ConcernsGrid from "../components/sections/ConcernsGrid";
import CtaBand from "../components/sections/CtaBand";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { CLINIC } from "../constants/clinic";

export default function Treatments() {
  useDocumentTitle("Treatments");
  return (
    <>
      <PageHeader
        eyebrow="Treatments"
        title="Homeopathic care for the whole family"
        intro="Below are the areas people most often consult us about. If your concern isn't listed, call or message us and we'll tell you honestly whether we can help."
      />
      <ConcernsGrid heading={false} className="bg-canvas" />

      <Container className="pb-20 sm:pb-28">
        <div className="flex gap-4 rounded-2xl border border-line bg-surface p-6" data-reveal>
          <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-ink-muted">
            Every case is assessed individually and results vary from person to person. Please continue any medicines
            prescribed by your doctor unless {CLINIC.doctor} advises otherwise, and seek emergency care for urgent
            symptoms.
          </p>
        </div>
      </Container>

      <CtaBand title="Not sure if homeopathy is right for you?" />
    </>
  );
}
