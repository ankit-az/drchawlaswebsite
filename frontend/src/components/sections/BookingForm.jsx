import { useRef, useState } from "react";
import { Building2, Video, CircleCheck, Send } from "lucide-react";
import FormField from "../common/FormField";
import { WhatsAppIcon } from "../common/BrandIcons";
import { CLINIC } from "../../constants/clinic";
import { whatsappLink } from "../../utils/contact";

const INITIAL = { name: "", phone: "", mode: "In clinic", date: "", time: "", concern: "" };

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function validate(field, value) {
  if (field === "name") {
    return value.trim().length >= 2 ? "" : "Enter the patient's name";
  }
  if (field === "phone") {
    const digits = value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    return /^[6-9]\d{9}$/.test(digits) ? "" : "Enter a 10-digit mobile number";
  }
  return "";
}

function buildMessage(v) {
  const date = v.date
    ? new Date(`${v.date}T00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })
    : "";
  const details = [
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
    `Consultation: ${v.mode}`,
    (date || v.time) && `Preferred time: ${[date, v.time].filter(Boolean).join(", ")}`,
    v.concern.trim() && `Concern: ${v.concern.trim()}`,
  ].filter(Boolean);
  return `Hello ${CLINIC.doctor}, I'd like to book a consultation.\n\n${details.join("\n")}`;
}

/**
 * Booking request that opens WhatsApp with the details pre-filled.
 * Validation runs on blur, and an error clears as soon as the field is fixed.
 */
export default function BookingForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sentLink, setSentLink] = useState("");
  const nameRef = useRef(null);
  const phoneRef = useRef(null);

  const update = (field) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: validate(field, value) }));
  };

  const blur = (field) => () => setErrors((err) => ({ ...err, [field]: validate(field, values[field]) }));

  const submit = (e) => {
    e.preventDefault();
    const next = { name: validate("name", values.name), phone: validate("phone", values.phone) };
    setErrors(next);
    const firstInvalid = ["name", "phone"].find((f) => next[f]);
    if (firstInvalid) {
      (firstInvalid === "name" ? nameRef : phoneRef).current?.focus();
      return;
    }
    const link = whatsappLink(buildMessage(values));
    window.open(link, "_blank", "noopener,noreferrer");
    setSentLink(link);
  };

  if (sentLink) {
    return (
      <div className="animate-rise rounded-3xl border border-line bg-surface p-8 text-center shadow-soft sm:p-10" role="status">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary">
          <CircleCheck className="size-7" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-semibold">Almost done: press send in WhatsApp</h3>
        <p className="mx-auto mt-3 max-w-sm text-ink-muted">
          We&rsquo;ve opened WhatsApp with your details filled in. Send the message and we&rsquo;ll reply to confirm
          your slot.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={sentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-white hover:bg-primary-hover"
          >
            <WhatsAppIcon className="size-4" />
            Open WhatsApp again
          </a>
          <button
            type="button"
            onClick={() => {
              setValues(INITIAL);
              setSentLink("");
            }}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-line px-6 font-semibold text-ink hover:bg-sand"
          >
            Book for someone else
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8"
      aria-labelledby="booking-title"
    >
      <h3 id="booking-title" className="text-2xl font-semibold">
        Request an appointment
      </h3>
      <p className="mt-2 text-ink-muted">Takes under a minute. We&rsquo;ll confirm your slot on WhatsApp.</p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <FormField
          ref={nameRef}
          label="Patient name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={update("name")}
          onBlur={blur("name")}
          error={errors.name}
        />
        <FormField
          ref={phoneRef}
          label="Mobile number"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          value={values.phone}
          onChange={update("phone")}
          onBlur={blur("phone")}
          error={errors.phone}
        />
      </div>

      <fieldset className="mt-5">
        <legend className="mb-1.5 text-sm font-semibold text-ink">Consultation type</legend>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: "In clinic", icon: Building2 },
            { value: "Online", icon: Video },
          ].map(({ value, icon: Icon }) => (
            <label
              key={value}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line px-4 transition-[border-color,background-color] duration-150 has-checked:border-primary has-checked:bg-primary-soft has-focus-visible:ring-4 has-focus-visible:ring-primary/20"
            >
              <input
                type="radio"
                name="mode"
                value={value}
                checked={values.mode === value}
                onChange={update("mode")}
                className="sr-only"
              />
              <Icon className="size-5 text-primary" aria-hidden="true" />
              <span className="font-medium">{value}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <FormField
          label="Preferred date"
          optional
          name="date"
          type="date"
          min={todayISO()}
          value={values.date}
          onChange={update("date")}
        />
        <FormField as="select" label="Preferred time" optional name="time" value={values.time} onChange={update("time")}>
          <option value="">Any time</option>
          <option>Morning</option>
          <option>Afternoon</option>
          <option>Evening</option>
        </FormField>
      </div>

      <FormField
        as="textarea"
        className="mt-5"
        label="What would you like help with?"
        optional
        name="concern"
        rows={3}
        maxLength={500}
        hint="A line or two is enough. You can share the details at your consultation."
        value={values.concern}
        onChange={update("concern")}
      />

      <button
        type="submit"
        className="mt-7 inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-7 font-semibold text-white shadow-soft transition-[background-color,box-shadow] duration-200 hover:bg-primary-hover hover:shadow-lift active:scale-[0.99]"
      >
        <Send className="size-4" aria-hidden="true" />
        Send request on WhatsApp
      </button>
      <p className="mt-3 text-center text-sm text-ink-muted">
        Your details go only to the clinic&rsquo;s WhatsApp, {CLINIC.phoneDisplay}.
      </p>
    </form>
  );
}
