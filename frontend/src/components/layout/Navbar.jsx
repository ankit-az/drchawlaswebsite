import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, UserRound, MapPin } from "lucide-react";
import Container from "../common/Container";
import Logo from "../common/Logo";
import Button from "../common/Button";
import { FacebookIcon } from "../common/BrandIcons";
import { CLINIC } from "../../constants/clinic";
import { telLink } from "../../utils/contact";
import useAuth from "../../hooks/useAuth";
import { NAV_LINKS } from "../../constants/navigation";

function linkClass({ isActive }) {
  return `relative rounded-lg px-3 py-2 text-[0.95rem] font-medium transition-colors duration-150 ${
    isActive ? "text-primary" : "text-ink-muted hover:text-ink"
  }`;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the menu; lock page scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const accountLink = isAuthenticated
    ? { to: "/account", label: user?.name?.split(" ")[0] || "Account" }
    : { to: "/login", label: "Sign in" };

  return (
    <header className="sticky top-0 z-40">
      {/* Utility bar (desktop) */}
      <div className="hidden bg-primary-ink text-sm text-white/85 md:block">
        <Container className="flex h-10 items-center justify-between">
          <p>Personalised homeopathic care, in clinic and online</p>
          <div className="flex items-center gap-5">
            {CLINIC.area && (
              <Link to="/book#location" className="hidden items-center gap-2 rounded hover:text-white lg:inline-flex">
                <MapPin className="size-3.5" aria-hidden="true" />
                {CLINIC.area}
              </Link>
            )}
            <a href={telLink} className="inline-flex items-center gap-2 rounded hover:text-white">
              <Phone className="size-3.5" aria-hidden="true" />
              {CLINIC.phoneDisplay}
            </a>
            <a
              href={CLINIC.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded hover:text-white"
            >
              <FacebookIcon className="size-3.5" />
              Facebook
            </a>
          </div>
        </Container>
      </div>

      <div
        className={`border-b bg-canvas/95 backdrop-blur-sm transition-[border-color,box-shadow] duration-200 ${
          scrolled || open ? "border-line shadow-soft" : "border-transparent"
        }`}
      >
        <Container as="nav" aria-label="Main" className="flex h-18 items-center justify-between gap-4">
          <Logo onClick={close} />

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.end} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <NavLink to={accountLink.to} className={linkClass}>
              <span className="inline-flex items-center gap-1.5">
                <UserRound className="size-4" aria-hidden="true" />
                {accountLink.label}
              </span>
            </NavLink>
            <Button to="/book">Book appointment</Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-primary-soft lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </Container>

        {/* Mobile menu */}
        {open && (
          <div id="mobile-menu" className="border-t border-line bg-canvas lg:hidden">
            <Container className="animate-rise flex max-h-[calc(100dvh-4.5rem)] flex-col gap-1 overflow-y-auto py-4">
              {[...NAV_LINKS, accountLink].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={close}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center rounded-xl px-4 text-lg font-medium ${
                      isActive ? "bg-primary-soft text-primary" : "text-ink hover:bg-sand"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-3 grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
                <Button to="/book" size="lg" onClick={close}>
                  Book appointment
                </Button>
                <Button href={telLink} variant="secondary" size="lg">
                  <Phone className="size-4" aria-hidden="true" />
                  Call {CLINIC.phoneDisplay}
                </Button>
              </div>
            </Container>
          </div>
        )}
      </div>
    </header>
  );
}
