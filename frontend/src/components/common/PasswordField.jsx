import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import FormField from "./FormField";

export default function PasswordField(props) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <FormField type={visible ? "text" : "password"} {...props} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className="absolute top-[1.85rem] right-1 inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-ink-muted hover:text-ink"
      >
        {visible ? <EyeOff className="size-5" aria-hidden="true" /> : <Eye className="size-5" aria-hidden="true" />}
      </button>
    </div>
  );
}
