import PageHeader from "../components/common/PageHeader";
import BookingSection from "../components/sections/BookingSection";
import FaqList from "../components/sections/FaqList";
import LocationMap from "../components/sections/LocationMap";
import FacebookSection from "../components/sections/FacebookSection";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { CLINIC } from "../constants/clinic";

export default function Book() {
  useDocumentTitle("Book an appointment");
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Book your consultation"
        intro={`Call or WhatsApp ${CLINIC.phoneDisplay}, or send the form below. Consultations are available in clinic and online.`}
      />
      <BookingSection />
      <LocationMap className="pt-0 sm:pt-0" />
      <div className="bg-sand">
        <FaqList />
      </div>
      <div className="pt-20 sm:pt-28">
        <FacebookSection />
      </div>
    </>
  );
}
