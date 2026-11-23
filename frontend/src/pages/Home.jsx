import Hero from "../components/sections/Hero";
import TrustStrip from "../components/sections/TrustStrip";
import DoctorIntro from "../components/sections/DoctorIntro";
import ConcernsGrid from "../components/sections/ConcernsGrid";
import ProcessSteps from "../components/sections/ProcessSteps";
import Principles from "../components/sections/Principles";
import BookingSection from "../components/sections/BookingSection";
import FaqList from "../components/sections/FaqList";
import LocationMap from "../components/sections/LocationMap";
import FacebookSection from "../components/sections/FacebookSection";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Home() {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <TrustStrip />
      <DoctorIntro />
      <ConcernsGrid limit={6} />
      <ProcessSteps />
      <Principles />
      <BookingSection className="bg-sand" />
      <LocationMap />
      <div className="bg-sand">
        <FaqList />
      </div>
      <FacebookSection className="py-20 sm:py-28" />
    </>
  );
}
