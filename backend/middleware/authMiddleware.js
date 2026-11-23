import { verifyToken } from "../utils/jwt.js";
import AppError from "../utils/AppError.js";

// Requires "Authorization: Bearer <token>". On success sets
// req.user = { id, role } for the next handlers.
export function protect(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new AppError("Not authenticated", 401);
  }

  try {
    const payload = verifyToken(token);
    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }
}

// Use after protect, e.g. router.get("/admin", protect, authorize("admin"), handler)
export function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      throw new AppError("You do not have permission to do this", 403);
    }
    next();
  };
}
