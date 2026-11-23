import { Outlet, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Logo from "../components/common/Logo";
import BotanicalArt from "../components/common/BotanicalArt";
import { CLINIC } from "../constants/clinic";

export default function AuthLayout() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-primary p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo light />
        <BotanicalArt className="absolute -right-10 bottom-0 h-[85%] text-white/15" />
        <div className="relative max-w-md">
          <p className="font-serif text-3xl leading-snug">
            &ldquo;Care that looks at the whole person, not just the symptom.&rdquo;
          </p>
          <p className="mt-4 text-white/75">{CLINIC.name}</p>
        </div>
      </aside>

      <div className="flex flex-col px-4 py-8 sm:px-8">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <Logo />
          </div>
          <Link
            to="/"
            className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to site
          </Link>
        </div>
        <main id="main" className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
