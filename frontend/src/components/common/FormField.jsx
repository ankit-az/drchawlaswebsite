import { useId } from "react";
import { CircleAlert } from "lucide-react";

const control =
  "w-full rounded-xl border bg-surface px-4 text-base text-ink placeholder:text-ink-muted/70 " +
  "transition-[border-color,box-shadow] duration-150 outline-none " +
  "focus:border-primary focus:ring-4 focus:ring-primary/15";

/**
 * Labelled input with hint and inline error. `as` can be "input", "select"
 * or "textarea". The error is linked via aria-describedby for screen readers.
 */
export default function FormField({ label, as = "input", error, hint, optional, className = "", children, ...props }) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const Tag = as;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-ink">
        {label}
        {optional && <span className="text-xs font-normal text-ink-muted">Optional</span>}
      </label>
      <Tag
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
        className={`${control} ${as === "textarea" ? "min-h-28 py-3" : "min-h-12"} ${
          error ? "border-danger focus:border-danger focus:ring-danger/15" : "border-line"
        }`}
        {...props}
      >
        {children}
      </Tag>
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-sm text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-danger">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}
