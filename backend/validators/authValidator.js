import AppError from "../utils/AppError.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Each validator checks req.body, normalizes it (trim, lowercase email),
// and throws a 400 listing every problem at once.

export function validateLogin(req, res, next) {
  const { email, password } = req.body ?? {};
  const errors = {};

  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    errors.email = "A valid email is required";
  }
  if (typeof password !== "string" || password.length === 0) {
    errors.password = "Password is required";
  }

  if (Object.keys(errors).length) {
    throw new AppError("Validation failed", 400, errors);
  }

  req.body = { email: email.trim().toLowerCase(), password };
  next();
}

export function validateRegister(req, res, next) {
  const { name, email, password } = req.body ?? {};
  const errors = {};

  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
    errors.name = "Name must be 2-100 characters";
  }
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    errors.email = "A valid email is required";
  }
  if (typeof password !== "string" || password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    // bcrypt ignores everything after 72 bytes
    errors.password = "Password must be at most 72 characters";
  }

  if (Object.keys(errors).length) {
    throw new AppError("Validation failed", 400, errors);
  }

  req.body = { name: name.trim(), email: email.trim().toLowerCase(), password };
  next();
}
