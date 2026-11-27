import { request } from "./api";

// Photo uploads can be slow on mobile data.
const UPLOAD_TIMEOUT_MS = 60000;

export const listMedicines = () => request("/medicines");

export const getMedicine = (id) => request(`/medicines/${id}`);

// `formData` comes from buildMedicineForm() in pages/admin/MedicineEditor.jsx.
export const createMedicine = (formData, token) =>
  request("/medicines", { method: "POST", body: formData, token, timeout: UPLOAD_TIMEOUT_MS });

export const updateMedicine = (id, formData, token) =>
  request(`/medicines/${id}`, { method: "PUT", body: formData, token, timeout: UPLOAD_TIMEOUT_MS });

export const deleteMedicine = (id, token) => request(`/medicines/${id}`, { method: "DELETE", token });
