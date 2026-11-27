import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CircleCheck, LoaderCircle, Pencil, Pill, Plus, RotateCw, Trash2, X } from "lucide-react";
import Container from "../../components/common/Container";
import Button from "../../components/common/Button";
import FormAlert from "../../components/common/FormAlert";
import SearchField from "../../components/common/SearchField";
import MedicineImage from "../../components/medicines/MedicineImage";
import useAuth from "../../hooks/useAuth";
import useMedicines from "../../hooks/useMedicines";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import { categoryLabel } from "../../constants/medicines";
import { deleteMedicine } from "../../services/medicineService";
import { formatPrice } from "../../utils/format";
import { medicineDetails, searchMedicines } from "../../utils/medicines";

function Notice({ children, onDismiss }) {
  if (!children) return null;
  return (
    <div role="status" className="flex items-center gap-3 rounded-xl border border-primary/25 bg-primary-soft p-4 text-sm text-primary-ink">
      <CircleCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <p className="flex-1">{children}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full hover:bg-white/60"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function MedicineRow({ medicine, confirming, deleting, onAskDelete, onCancelDelete, onDelete }) {
  const details = medicineDetails(medicine);
  return (
    <li className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-4">
        <MedicineImage src={medicine.image_url} className="size-16 shrink-0 rounded-xl border border-line" iconClassName="size-6" />

        <div className="min-w-0 flex-1 basis-48">
          <p className="truncate font-semibold">{medicine.name}</p>
          <p className="truncate text-sm text-ink-muted">
            {[categoryLabel(medicine.category), details].filter(Boolean).join(" · ")}
          </p>
        </div>

        <div className="flex items-center gap-3 whitespace-nowrap sm:w-60 sm:justify-end">
          <span className={medicine.price === null ? "text-sm text-ink-muted" : "font-semibold"}>
            {formatPrice(medicine.price)}
          </span>
          {!medicine.in_stock && (
            <span className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-ink-muted">
              Out of stock
            </span>
          )}
        </div>

        <div className="flex w-full gap-2 sm:w-auto">
          <Button to={`/admin/medicines/${medicine.id}/edit`} variant="secondary" className="flex-1 sm:flex-none" aria-label={`Edit ${medicine.name}`}>
            <Pencil className="size-4" aria-hidden="true" />
            Edit
          </Button>
          <Button
            variant="ghost"
            onClick={onAskDelete}
            disabled={confirming}
            className="flex-1 text-danger hover:bg-danger-soft sm:flex-none"
            aria-label={`Delete ${medicine.name}`}
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </Button>
        </div>
      </div>

      {confirming && (
        <div className="animate-rise mt-4 flex flex-col gap-3 rounded-xl bg-danger-soft p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-danger">
            Delete &ldquo;{medicine.name}&rdquo;? It will be removed from the website. This can&rsquo;t be undone.
          </p>
          <div className="flex shrink-0 gap-2">
            {/* Focus lands on the safe choice first. */}
            <Button variant="secondary" onClick={onCancelDelete} disabled={deleting} autoFocus>
              Cancel
            </Button>
            <Button variant="danger" onClick={onDelete} disabled={deleting}>
              {deleting && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
              {deleting ? "Deleting…" : "Delete medicine"}
            </Button>
          </div>
        </div>
      )}
    </li>
  );
}

export default function ManageMedicines() {
  useDocumentTitle("Manage medicines");
  const { token } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { status, medicines, error, retry, removeLocal } = useMedicines();

  const [notice, setNotice] = useState(location.state?.notice ?? "");
  const [actionError, setActionError] = useState("");
  const [query, setQuery] = useState("");
  const [confirmingId, setConfirmingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // The editor passes a "Saved ..." notice in history state. Clear it so a
  // reload or Back doesn't show it again.
  useEffect(() => {
    if (location.state?.notice) navigate(location.pathname, { replace: true, state: null });
  }, [location.state, location.pathname, navigate]);

  const visible = useMemo(() => searchMedicines(medicines, query), [medicines, query]);

  const remove = async (medicine) => {
    setDeletingId(medicine.id);
    setActionError("");
    try {
      await deleteMedicine(medicine.id, token);
      removeLocal(medicine.id);
      setNotice(`Deleted “${medicine.name}”.`);
      setConfirmingId(null);
    } catch (err) {
      setActionError(err.status === 404 ? `“${medicine.name}” was already deleted.` : err.message);
      if (err.status === 404) removeLocal(medicine.id);
    } finally {
      setDeletingId(null);
    }
  };

  let content;
  if (status === "loading") {
    content = (
      <div className="flex justify-center py-16" role="status">
        <LoaderCircle className="size-6 animate-spin text-primary" aria-hidden="true" />
        <span className="sr-only">Loading medicines…</span>
      </div>
    );
  } else if (status === "error") {
    content = (
      <div className="flex flex-col items-start gap-4">
        <FormAlert>{error}</FormAlert>
        <Button variant="secondary" onClick={retry}>
          <RotateCw className="size-4" aria-hidden="true" />
          Try again
        </Button>
      </div>
    );
  } else if (medicines.length === 0) {
    content = (
      <div className="flex flex-col items-center rounded-3xl border border-dashed border-line bg-surface px-6 py-14 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary">
          <Pill className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-2xl font-semibold">No medicines yet</h2>
        <p className="mt-2 max-w-md text-ink-muted">
          Add tablets, dilutions and other medicines with a photo and price. They appear on the Medicines page as soon
          as you save.
        </p>
        <Button to="/admin/medicines/new" className="mt-6">
          <Plus className="size-4" aria-hidden="true" />
          Add your first medicine
        </Button>
      </div>
    );
  } else {
    content = (
      <>
        <SearchField label="Search" placeholder="Name, brand or potency" value={query} onChange={setQuery} className="max-w-md" />
        {visible.length > 0 ? (
          <ul className="mt-6 space-y-3">
            {visible.map((m) => (
              <MedicineRow
                key={m.id}
                medicine={m}
                confirming={confirmingId === m.id}
                deleting={deletingId === m.id}
                onAskDelete={() => {
                  setConfirmingId(m.id);
                  setActionError("");
                }}
                onCancelDelete={() => setConfirmingId(null)}
                onDelete={() => remove(m)}
              />
            ))}
          </ul>
        ) : (
          <div className="mt-6 rounded-2xl border border-line bg-surface p-8 text-center">
            <p className="font-semibold">Nothing matches &ldquo;{query.trim()}&rdquo;</p>
            <Button variant="secondary" onClick={() => setQuery("")} className="mt-4">
              Clear search
            </Button>
          </div>
        )}
      </>
    );
  }

  return (
    <Container className="py-14 sm:py-20">
      <div className="animate-rise flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold tracking-wide text-accent-ink uppercase">Clinic admin</p>
          <h1 className="mt-2 text-4xl font-semibold">Medicines</h1>
          <p className="mt-2 text-ink-muted">
            {status === "ready" && `${medicines.length} listed. `}
            Changes show on the{" "}
            <Link to="/medicines" className="rounded font-semibold text-primary hover:underline">
              Medicines page
            </Link>{" "}
            straight away.
          </p>
        </div>
        <Button to="/admin/medicines/new" className="self-start sm:self-auto">
          <Plus className="size-4" aria-hidden="true" />
          Add medicine
        </Button>
      </div>

      <div className="mt-8 space-y-3">
        <Notice onDismiss={() => setNotice("")}>{notice}</Notice>
        <FormAlert>{actionError}</FormAlert>
      </div>

      <div className="mt-6">{content}</div>
    </Container>
  );
}
