// Single source of truth for clinic details shown across the site.
// Fields left empty are hidden automatically. Fill them in once confirmed.

export const CLINIC = {
  name: "Dr. Chawla's Homeopathy Health Care",
  shortName: "Dr. Chawla's",
  doctor: "Dr. Juhi Chawla",
  specialty: "Homeopathy",

  phoneDisplay: "83769 43013",
  phoneE164: "+918376943013", // used for tel: links
  whatsapp: "918376943013", // used for wa.me links (no +)
  facebook: "https://www.facebook.com/Drjuhichawla",

  // Location. The map and "Get directions" use these.
  area: "DLF Phase 1, Gurugram", // short form for the top bar
  address: "DLF Phase 1, Gurugram, Haryana", // add shop/house number and PIN when available
  // Optional: the clinic's own Google Maps share link (Google Maps → Share → Copy link).
  // When set, "Get directions" opens the exact clinic pin instead of the area.
  mapsUrl: "",

  // TODO: fill these in. Each one appears on the site only once it is set.
  doctorPhoto: "", // put the photo in frontend/public/images/ and use e.g. "/images/dr-juhi-chawla.jpg"
  qualifications: "", // e.g. "BHMS"
  experienceYears: "", // e.g. "10+"
  hours: [
    // { days: "Mon - Sat", time: "10:00 AM - 1:30 PM, 5:00 PM - 8:00 PM" },
  ],
  email: "",
};
