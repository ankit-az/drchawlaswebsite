import { Phone } from "lucide-react";
import { WhatsAppIcon } from "../common/BrandIcons";
import { telLink, whatsappLink } from "../../utils/contact";

// Always-visible Call / WhatsApp bar on small screens.
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-canvas/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={telLink}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface font-semibold text-ink active:scale-[0.98]"
        >
          <Phone className="size-4" aria-hidden="true" />
          Call now
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary font-semibold text-white active:scale-[0.98]"
        >
          <WhatsAppIcon className="size-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
