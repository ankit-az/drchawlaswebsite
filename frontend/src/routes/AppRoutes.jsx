import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import { ProtectedRoute, GuestRoute } from "./ProtectedRoute";
import Home from "../pages/Home";
import About from "../pages/About";
import Treatments from "../pages/Treatments";
import Medicines from "../pages/Medicines";
import ManageMedicines from "../pages/admin/ManageMedicines";
import MedicineEditor from "../pages/admin/MedicineEditor";
import { STAFF_ROLES } from "../constants/roles";
import Book from "../pages/Book";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Account from "../pages/Account";
import NotFound from "../pages/NotFound";
import UnderDevelopment from "../pages/UnderDevelopment";
import { BACKEND_ENABLED } from "../constants/features";

// Pages that need the backend. While it's off they show an "under development" notice.
const BACKEND_PATHS = ["login", "register", "account", "admin/*"];

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="treatments" element={<Treatments />} />
        <Route path="medicines" element={<Medicines />} />
        <Route path="book" element={<Book />} />
        {BACKEND_ENABLED ? (
          <>
            <Route element={<ProtectedRoute />}>
              <Route path="account" element={<Account />} />
            </Route>
            <Route element={<ProtectedRoute roles={STAFF_ROLES} />}>
              <Route path="admin/medicines" element={<ManageMedicines />} />
              <Route path="admin/medicines/new" element={<MedicineEditor />} />
              <Route path="admin/medicines/:id/edit" element={<MedicineEditor />} />
            </Route>
          </>
        ) : (
          BACKEND_PATHS.map((path) => <Route key={path} path={path} element={<UnderDevelopment />} />)
        )}
        <Route path="*" element={<NotFound />} />
      </Route>

      {BACKEND_ENABLED && (
        <Route element={<GuestRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>
        </Route>
      )}
    </Routes>
  );
}
