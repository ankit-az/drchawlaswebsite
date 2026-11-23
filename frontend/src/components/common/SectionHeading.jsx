export default function SectionHeading({ eyebrow, title, intro, align = "left", as: Tag = "h2", className = "" }) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`} data-reveal>
      {eyebrow && (
        <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-accent-ink uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-accent" />
          {eyebrow}
        </p>
      )}
      <Tag className="text-3xl font-semibold sm:text-4xl">{title}</Tag>
      {intro && <p className="mt-4 text-lg text-ink-muted">{intro}</p>}
    </div>
  );
}
