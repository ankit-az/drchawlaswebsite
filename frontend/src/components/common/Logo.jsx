import { Link } from "react-router-dom";
import { CLINIC } from "../../constants/clinic";

// `inverted` swaps the colours so the mark stays visible on green backgrounds.
export function LeafMark({ className = "size-10", inverted = false }) {
  const tile = inverted ? "var(--color-accent-soft)" : "var(--color-primary)";
  const leaf = inverted ? "var(--color-primary)" : "var(--color-accent-soft)";
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <rect width="40" height="40" rx="12" fill={tile} />
      <path d="M20 31c0-8.5 2.6-14.6 10-19.5-8.6 0-14.6 4.8-14.6 12.2 0 2.6 1.3 5 4.6 7.3Z" fill={leaf} />
      <path d="M20 31c0-6-1.3-9.8-5-13.5" stroke={tile} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ light = false, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3 rounded-lg" aria-label={`${CLINIC.name}, home`}>
      <LeafMark inverted={light} className="size-10 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
      <span className="leading-tight">
        <span className={`block font-serif text-lg font-semibold ${light ? "text-white" : "text-ink"}`}>
          {CLINIC.shortName}
        </span>
        <span className={`block text-xs font-medium tracking-wide uppercase ${light ? "text-white/70" : "text-ink-muted"}`}>
          Homeopathy Health Care
        </span>
      </span>
    </Link>
  );
}
