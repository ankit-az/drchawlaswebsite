import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap " +
  "transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 cursor-pointer";

const variants = {
  primary: "bg-primary text-white shadow-soft hover:bg-primary-hover hover:shadow-lift",
  secondary: "border border-line bg-surface text-ink hover:border-primary/40 hover:bg-primary-soft",
  light: "bg-white text-primary-ink hover:bg-accent-soft",
  outlineLight: "border border-white/40 text-white hover:border-white hover:bg-white/10",
  ghost: "text-primary hover:bg-primary-soft",
  danger: "bg-danger text-white shadow-soft hover:bg-danger/90",
};

const sizes = {
  md: "min-h-11 px-5 text-[0.95rem]",
  lg: "min-h-13 px-7 text-base",
};

/**
 * Renders a router <Link> (to), an <a> (href) or a <button>.
 * External links open in a new tab automatically.
 */
export default function Button({ to, href, variant = "primary", size = "md", className = "", children, ...props }) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={classes} {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
