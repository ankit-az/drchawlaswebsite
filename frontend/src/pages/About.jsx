import PageHeader from "../components/common/PageHeader";
import DoctorIntro from "../components/sections/DoctorIntro";
import Principles from "../components/sections/Principles";
import ProcessSteps from "../components/sections/ProcessSteps";
import CtaBand from "../components/sections/CtaBand";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { CLINIC } from "../constants/clinic";

export default function About() {
  useDocumentTitle("About");
  return (
    <>
      <PageHeader
        eyebrow="About the clinic"
        title={CLINIC.name}
        intro={`A homeopathy practice led by ${CLINIC.doctor}, built on careful listening and individualised treatment.`}
      />
      <DoctorIntro showLink={false} />

      <section className="bg-sand py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="About homeopathy"
            title="A system of medicine centred on the individual"
          />
          <div className="space-y-5 text-lg text-ink-muted" data-reveal>
            <p>
              Homeopathy looks at the person as a whole. Alongside your main complaint, the doctor considers how you
              sleep, what you eat, how you respond to stress and weather, and your past history.
            </p>
            <p>
              The remedy is then chosen to match that complete picture. That&rsquo;s why two people with the same
              diagnosis may be given different medicines.
            </p>
            <p>
              Medicines are given in small doses, are easy to take, and are commonly prescribed for children, adults
              and older people alike.
            </p>
          </div>
        </Container>
      </section>

      <Principles />
      <ProcessSteps />
      <CtaBand />
    </>
  );
}
