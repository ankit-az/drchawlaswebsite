import { Pill } from "lucide-react";

// Medicine photo (a Cloudinary URL, or a blob: preview while editing), or a
// pill icon when there isn't one. Sizing comes from className.
export default function MedicineImage({ src, className = "", iconClassName = "size-10" }) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden text-primary/35 ${src ? "bg-white" : "bg-sand"} ${className}`}
    >
      {src ? (
        <img src={src} alt="" loading="lazy" className="size-full object-contain" />
      ) : (
        <Pill className={iconClassName} aria-hidden="true" />
      )}
    </div>
  );
}
