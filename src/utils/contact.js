// PLACEHOLDERS: replace every value below with verified details before the website goes live,
// then set contactIsPlaceholder to false.
export const contactIsPlaceholder = true

export const contact = {
  whatsappNumber: '910000000000',
  phoneNumber: '+910000000000',
  phoneDisplay: '+91 00000 00000',
  email: 'enquiry@example.com',
  address: '[Clinic address to be confirmed]',
}

export const phoneUrl = `tel:${contact.phoneNumber}`
export const emailUrl = `mailto:${contact.email}`

export const whatsappUrl = (
  message = "Hello, I would like to enquire about a consultation with Dr. Chawla's Healthcare.",
) => `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`
