import { Navigate, Outlet, useLocation } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import useAuth from "../hooks/useAuth";

// Pages that need a signed-in user. Others are sent to /login and returned afterwards.
// With `roles`, signed-in users without one of those roles go to /account.
export function ProtectedRoute({ roles }) {
  const { isAuthenticated, status, user } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return (
      <div className="flex min-h-[50vh] items-center justify-center" role="status">
        <LoaderCircle className="size-6 animate-spin text-primary" aria-hidden="true" />
        <span className="sr-only">Loading your account…</span>
      </div>
    );
  }
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/account" replace />;
  return <Outlet />;
}

// Login/register pages: signed-in users go straight to their account.
export function GuestRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/account" replace /> : <Outlet />;
}
