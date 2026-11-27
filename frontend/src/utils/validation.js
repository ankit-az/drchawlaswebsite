const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mirrors backend/validators/authValidator.js so users get instant feedback.
export const rules = {
  name: (v) => {
    const length = v.trim().length;
    return length < 2 ? "Enter your full name" : length > 100 ? "Use 100 characters or fewer" : "";
  },
  email: (v) => (EMAIL_REGEX.test(v.trim()) ? "" : "Enter an email like name@example.com"),
  password: (v) => (v ? "" : "Enter your password"),
  newPassword: (v) =>
    v.length < 8 ? "Use at least 8 characters" : v.length > 72 ? "Use 72 characters or fewer" : "",
};
