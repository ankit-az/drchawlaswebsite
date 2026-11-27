// Roles allowed to manage clinic content such as medicines.
// The backend checks this too (routes/medicineRoutes.js); this only hides UI.
export const STAFF_ROLES = ["admin", "doctor"];

export const isStaff = (user) => Boolean(user && STAFF_ROLES.includes(user.role));
