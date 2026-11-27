import { useCallback, useEffect, useState } from "react";
import { listMedicines } from "../services/medicineService";
import { BACKEND_ENABLED } from "../constants/features";

/**
 * Loads the full medicine list once.
 * status: "loading" | "ready" | "error", or "disabled" while the backend is
 * switched off (nothing is fetched). retry() loads it again.
 */
export default function useMedicines() {
  const [state, setState] = useState({ status: BACKEND_ENABLED ? "loading" : "disabled", medicines: [], error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!BACKEND_ENABLED) return;
    let cancelled = false;
    listMedicines()
      .then((data) => !cancelled && setState({ status: "ready", medicines: data.medicines, error: "" }))
      .catch((err) => !cancelled && setState({ status: "error", medicines: [], error: err.message }));
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setState((s) => ({ ...s, status: "loading", error: "" }));
    setAttempt((n) => n + 1);
  }, []);

  // Drop an item locally after it's deleted, without refetching.
  const removeLocal = useCallback(
    (id) => setState((s) => ({ ...s, medicines: s.medicines.filter((m) => m.id !== id) })),
    []
  );

  return { ...state, retry, removeLocal };
}
