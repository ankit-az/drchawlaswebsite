import { categoryLabel } from "../constants/medicines";

// "30C · 30 ml · SBL", skipping empty parts.
export const medicineDetails = (m) => [m.potency, m.pack_size, m.brand].filter(Boolean).join(" · ");

// Case-insensitive match on name, brand, potency and category.
export function searchMedicines(medicines, query) {
  const q = query.trim().toLowerCase();
  if (!q) return medicines;
  return medicines.filter((m) =>
    [m.name, m.brand, m.potency, categoryLabel(m.category)].some((v) => v?.toLowerCase().includes(q))
  );
}

// Pre-filled WhatsApp message for ordering or asking about a medicine.
export function orderMessage(m) {
  const item = [m.name, m.potency, m.pack_size && `(${m.pack_size})`].filter(Boolean).join(" ");
  return m.in_stock
    ? `Hello, I'd like to order ${item}. Is it available?`
    : `Hello, I'm looking for ${item}. When will it be back in stock?`;
}
