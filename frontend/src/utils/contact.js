import { CLINIC } from "../constants/clinic";

export const telLink = `tel:${CLINIC.phoneE164}`;

export function whatsappLink(message = `Hello ${CLINIC.doctor}, I would like to book a consultation.`) {
  return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Google Maps embed (no API key needed) centred on the clinic address.
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(CLINIC.address)}&z=15&output=embed`;

// "Get directions": the clinic's own Maps link if set, otherwise a search for the address.
export const directionsLink =
  CLINIC.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.address)}`;
