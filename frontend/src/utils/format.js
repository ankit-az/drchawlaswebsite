const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const rupeesWithPaise = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2 });

// 120 -> "₹120", 99.5 -> "₹99.50", null -> "Price on request"
export function formatPrice(price) {
  if (price === null || price === undefined) return "Price on request";
  return (Number.isInteger(price) ? rupees : rupeesWithPaise).format(price);
}
