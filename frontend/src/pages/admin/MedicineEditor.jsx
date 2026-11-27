import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CircleAlert, ImagePlus, LoaderCircle, RotateCw, Trash2 } from "lucide-react";
import Container from "../../components/common/Container";
import Button from "../../components/common/Button";
import FormField from "../../components/common/FormField";
import FormAlert from "../../components/common/FormAlert";
import MedicineImage from "../../components/medicines/MedicineImage";
import useAuth from "../../hooks/useAuth";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import { IMAGE_TYPES, MAX_IMAGE_MB, MEDICINE_CATEGORIES } from "../../constants/medicines";
import { createMedicine, getMedicine, updateMedicine } from "../../services/medicineService";

const EMPTY = { name: "", category: "", brand: "", potency: "", pack_size: "", price: "", description: "", in_stock: true };

// Mirrors backend/validators/medicineValidator.js. Length limits on the
// other fields are enforced by maxLength on the inputs.
const PRICE_REGEX = /^\d{1,6}(\.\d{1,2})?$/;
const RULES = {
  name: (v) => {
    const length = v.trim().length;
    return length < 2 ? "Enter the medicine name" : length > 120 ? "Use 120 characters or fewer" : "";
  },
  category: (v) => (v ? "" : "Choose a category"),
  price: (v) => {
    const price = v.trim();
    return !price || (PRICE_REGEX.test(price) && Number(price) <= 100000) ? "" : "Enter a price like 120 or 99.50";
  },
};

const toFormValues = (m) => ({
  name: m.name,
  category: m.category,
  brand: m.brand ?? "",
  potency: m.potency ?? "",
  pack_size: m.pack_size ?? "",
  price: m.price === null ? "" : String(m.price),
  description: m.description ?? "",
  in_stock: m.in_stock,
});

function buildMedicineForm(values, { imageFile, removeImage }) {
  const form = new FormData();
  Object.entries(values).forEach(([key, value]) => form.append(key, String(value)));
  if (imageFile) form.append("image", imageFile);
  else if (removeImage) form.append("remove_image", "true");
  return form;
}

function saveErrorMessage(err) {
  if (err.status === 400) return "Some details need fixing. Check the highlighted fields.";
  if (err.status === 401) return "Your session has expired. Sign in again, then save.";
  if (err.status === 403) return "Your account can't manage medicines. Ask the clinic admin for access.";
  if (err.status === 404) return "This medicine was deleted, so it can't be saved.";
  return err.message;
}

// Remount the form when moving between "new" and an "edit" page.
export default function MedicineEditorPage() {
  const { id } = useParams();
  return <MedicineEditor key={id ?? "new"} id={id} />;
}

function MedicineEditor({ id }) {
  const isEdit = Boolean(id);
  useDocumentTitle(isEdit ? "Edit medicine" : "Add medicine");
  const { token } = useAuth();
  const navigate = useNavigate();
  const formRef = useRef(null);

  const [load, setLoad] = useState({ status: isEdit ? "loading" : "ready", error: "" });
  const [attempt, setAttempt] = useState(0);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  // Photo: the saved one (URL from the server), a newly picked file with its
  // preview URL, and whether the saved one should be removed.
  const [savedImage, setSavedImage] = useState(null);
  const [picked, setPicked] = useState(null); // { file, url }
  const [removeImage, setRemoveImage] = useState(false);
  const previewUrlRef = useRef(null);

  useEffect(() => {
    if (!isEdit) return;
    let cancelled = false;
    getMedicine(id)
      .then(({ medicine }) => {
        if (cancelled) return;
        setValues(toFormValues(medicine));
        setSavedImage(medicine.image_url);
        setLoad({ status: "ready", error: "" });
      })
      .catch((err) => !cancelled && setLoad({ status: err.status === 404 ? "notfound" : "error", error: err.message }));
    return () => {
      cancelled = true;
    };
  }, [id, isEdit, attempt]);

  // Free the preview's memory when leaving the page.
  useEffect(
    () => () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    },
    []
  );

  const setPickedFile = (file) => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    const url = file ? URL.createObjectURL(file) : null;
    previewUrlRef.current = url;
    setPicked(file ? { file, url } : null);
  };

  const update = (field) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: RULES[field] ? RULES[field](value) : "" }));
  };
  const blur = (field) => () => setErrors((err) => ({ ...err, [field]: RULES[field](values[field]) }));

  const pickImage = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // so choosing the same file again still fires onChange
    if (!file) return;
    if (!IMAGE_TYPES.includes(file.type)) {
      setErrors((err) => ({ ...err, image: "Choose a JPG, PNG or WebP image" }));
      return;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setErrors((err) => ({ ...err, image: `Choose an image under ${MAX_IMAGE_MB} MB` }));
      return;
    }
    setErrors((err) => ({ ...err, image: "" }));
    setPickedFile(file);
    setRemoveImage(false);
  };

  const clearImage = () => {
    setPickedFile(null);
    if (savedImage) setRemoveImage(true);
  };

  const focusFirstError = () =>
    requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());

  const submit = async (e) => {
    e.preventDefault();
    const next = Object.fromEntries(Object.entries(RULES).map(([field, check]) => [field, check(values[field])]));
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      focusFirstError();
      return;
    }

    setSaving(true);
    setFormError("");
    try {
      const form = buildMedicineForm(values, { imageFile: picked?.file, removeImage });
      const { medicine } = isEdit ? await updateMedicine(id, form, token) : await createMedicine(form, token);
      navigate("/admin/medicines", { state: { notice: `Saved “${medicine.name}”.` } });
    } catch (err) {
      setErrors(err.fieldErrors || {});
      setFormError(saveErrorMessage(err));
      setSaving(false);
      focusFirstError();
    }
  };

  const shownImage = picked?.url ?? (removeImage ? null : savedImage);
  const backLink = (
    <Link to="/admin/medicines" className="inline-flex items-center gap-2 rounded font-semibold text-primary hover:underline">
      <ArrowLeft className="size-4" aria-hidden="true" />
      All medicines
    </Link>
  );

  if (load.status === "loading") {
    return (
      <div className="flex min-h-[50vh] items-center justify-center" role="status">
        <LoaderCircle className="size-6 animate-spin text-primary" aria-hidden="true" />
        <span className="sr-only">Loading medicine…</span>
      </div>
    );
  }

  if (load.status !== "ready") {
    return (
      <Container className="max-w-3xl py-14 sm:py-20">
        {backLink}
        <h1 className="mt-6 text-3xl font-semibold">
          {load.status === "notfound" ? "This medicine no longer exists" : "We couldn't load this medicine"}
        </h1>
        <p className="mt-3 text-ink-muted">
          {load.status === "notfound" ? "It may have been deleted. Go back to the list to see what's there now." : load.error}
        </p>
        {load.status === "error" && (
          <Button
            variant="secondary"
            className="mt-6"
            onClick={() => {
              setLoad({ status: "loading", error: "" });
              setAttempt((n) => n + 1);
            }}
          >
            <RotateCw className="size-4" aria-hidden="true" />
            Try again
          </Button>
        )}
      </Container>
    );
  }

  return (
    <Container className="max-w-3xl py-14 sm:py-20">
      {backLink}
      <h1 className="animate-rise mt-6 text-4xl font-semibold">{isEdit ? "Edit medicine" : "Add a medicine"}</h1>
      <p className="mt-2 text-ink-muted">It appears on the Medicines page as soon as you save.</p>

      <form ref={formRef} noValidate onSubmit={submit} className="mt-8 space-y-6 rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8">
        <FormAlert>{formError}</FormAlert>

        {/* Photo */}
        <div>
          <p className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-ink">
            Photo
            <span className="text-xs font-normal text-ink-muted">Optional</span>
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <MedicineImage src={shownImage} className="size-32 shrink-0 rounded-2xl border border-line" iconClassName="size-8" />
            <div className="flex flex-col items-start gap-2">
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-5 text-[0.95rem] font-semibold text-ink transition-colors duration-200 has-focus-visible:ring-4 has-focus-visible:ring-primary/25 hover:border-primary/40 hover:bg-primary-soft">
                  <input
                    type="file"
                    accept={IMAGE_TYPES.join(",")}
                    onChange={pickImage}
                    className="sr-only"
                    aria-describedby="photo-hint"
                    aria-invalid={errors.image ? true : undefined}
                  />
                  <ImagePlus className="size-4" aria-hidden="true" />
                  {shownImage ? "Replace photo" : "Upload photo"}
                </label>
                {shownImage && (
                  <Button variant="ghost" onClick={clearImage} className="text-danger hover:bg-danger-soft">
                    <Trash2 className="size-4" aria-hidden="true" />
                    Remove photo
                  </Button>
                )}
              </div>
              <p id="photo-hint" className="text-sm text-ink-muted">
                JPG, PNG or WebP, up to {MAX_IMAGE_MB} MB. A photo of the pack on a plain background works best.
              </p>
              {errors.image && (
                <p className="flex items-center gap-1.5 text-sm font-medium text-danger">
                  <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
                  {errors.image}
                </p>
              )}
            </div>
          </div>
        </div>

        <FormField
          label="Medicine name"
          name="name"
          maxLength={120}
          placeholder="Arnica Montana"
          value={values.name}
          onChange={update("name")}
          onBlur={blur("name")}
          error={errors.name}
        />

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            as="select"
            label="Category"
            name="category"
            value={values.category}
            onChange={update("category")}
            onBlur={blur("category")}
            error={errors.category}
          >
            <option value="" disabled>
              Choose a category
            </option>
            {MEDICINE_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </FormField>
          <FormField
            label="Brand"
            optional
            name="brand"
            maxLength={80}
            placeholder="SBL, Dr. Reckeweg, Schwabe…"
            value={values.brand}
            onChange={update("brand")}
            error={errors.brand}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            label="Potency"
            optional
            name="potency"
            maxLength={20}
            hint="For example 30C, 200C, 1M or Q"
            value={values.potency}
            onChange={update("potency")}
            error={errors.potency}
          />
          <FormField
            label="Pack size"
            optional
            name="pack_size"
            maxLength={40}
            hint="For example 25 g, 30 ml or 450 tablets"
            value={values.pack_size}
            onChange={update("pack_size")}
            error={errors.pack_size}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <FormField
            label="Price (₹)"
            optional
            name="price"
            inputMode="decimal"
            hint="Leave blank to show “Price on request”"
            value={values.price}
            onChange={update("price")}
            onBlur={blur("price")}
            error={errors.price}
          />
          <div>
            <p className="mb-1.5 text-sm font-semibold text-ink">Availability</p>
            <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line px-4 transition-[border-color,background-color] duration-150 has-checked:border-primary has-checked:bg-primary-soft has-focus-visible:ring-4 has-focus-visible:ring-primary/20">
              <input
                type="checkbox"
                name="in_stock"
                checked={values.in_stock}
                onChange={update("in_stock")}
                className="size-5 accent-primary"
              />
              <span className="font-medium">In stock</span>
            </label>
            <p className="mt-1.5 text-sm text-ink-muted">Untick when it runs out. It stays listed as out of stock.</p>
          </div>
        </div>

        <FormField
          as="textarea"
          label="Description"
          optional
          name="description"
          rows={4}
          maxLength={2000}
          hint="What it's commonly used for, or anything patients should know."
          value={values.description}
          onChange={update("description")}
          error={errors.description}
        />

        <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end">
          <Button to="/admin/medicines" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
            {saving ? "Saving…" : isEdit ? "Save changes" : "Add medicine"}
          </Button>
        </div>
      </form>
    </Container>
  );
}
