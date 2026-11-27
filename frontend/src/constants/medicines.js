// Values mirror MEDICINE_CATEGORIES in backend/validators/medicineValidator.js.
export const MEDICINE_CATEGORIES = [
  { value: "tablets", label: "Tablets" },
  { value: "globules", label: "Globules (pills)" },
  { value: "dilution", label: "Dilutions" },
  { value: "mother_tincture", label: "Mother tinctures" },
  { value: "biochemic", label: "Biochemic salts" },
  { value: "drops", label: "Drops" },
  { value: "syrup", label: "Syrups" },
  { value: "ointment", label: "Ointments & creams" },
  { value: "other", label: "Other" },
];

export const categoryLabel = (value) => MEDICINE_CATEGORIES.find((c) => c.value === value)?.label ?? "Other";

// Photo rules, same as backend/middleware/upload.js.
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_MB = 5;
