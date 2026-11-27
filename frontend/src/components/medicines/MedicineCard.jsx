import Button from "../common/Button";
import { WhatsAppIcon } from "../common/BrandIcons";
import MedicineImage from "./MedicineImage";
import { categoryLabel } from "../../constants/medicines";
import { formatPrice } from "../../utils/format";
import { medicineDetails, orderMessage } from "../../utils/medicines";
import { whatsappLink } from "../../utils/contact";

export default function MedicineCard({ medicine }) {
  const details = medicineDetails(medicine);
  const inStock = medicine.in_stock;

  return (
    <li className="animate-rise flex flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
      <div className="relative border-b border-line">
        <MedicineImage src={medicine.image_url} className="aspect-[4/3] w-full p-5" iconClassName="size-14" />
        {!inStock && (
          <span className="absolute top-4 left-4 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-ink-muted">
            Out of stock
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold tracking-wide text-accent-ink uppercase">{categoryLabel(medicine.category)}</p>
        <h3 className="mt-1.5 text-xl font-semibold">{medicine.name}</h3>
        {details && <p className="mt-1 text-sm text-ink-muted">{details}</p>}
        {medicine.description && <p className="mt-3 line-clamp-3 text-ink-muted">{medicine.description}</p>}

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <p className={medicine.price === null ? "text-sm text-ink-muted" : "text-lg font-semibold"}>
            {formatPrice(medicine.price)}
          </p>
          <Button
            href={whatsappLink(orderMessage(medicine))}
            variant={inStock ? "primary" : "secondary"}
            aria-label={`${inStock ? "Order" : "Ask about"} ${medicine.name} on WhatsApp`}
          >
            <WhatsAppIcon className="size-4" />
            {inStock ? "Order" : "Ask"}
          </Button>
        </div>
      </div>
    </li>
  );
}
