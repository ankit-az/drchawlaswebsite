// The parts of the site that need the backend (medicine list, sign in,
// accounts, admin) stay off until VITE_BACKEND_ENABLED=true is set. While off,
// they show an "under development" notice and make no API requests.
export const BACKEND_ENABLED = import.meta.env.VITE_BACKEND_ENABLED === "true";
