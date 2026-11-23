import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MobileActionBar from "../components/layout/MobileActionBar";
import useReveal from "../hooks/useReveal";

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  useReveal();

  // New page starts at the top; links with an #anchor scroll to that section.
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-primary px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      {/* bottom padding on mobile so the fixed Call/WhatsApp bar never covers the footer */}
      <div className="bg-primary-ink pb-19 md:pb-0">
        <Footer />
      </div>
      <MobileActionBar />
    </div>
  );
}
