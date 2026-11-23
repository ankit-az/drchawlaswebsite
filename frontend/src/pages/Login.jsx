import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import FormField from "../components/common/FormField";
import PasswordField from "../components/common/PasswordField";
import FormAlert from "../components/common/FormAlert";
import useAuth from "../hooks/useAuth";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { rules } from "../utils/validation";

const FIELDS = { email: rules.email, password: rules.password };

export default function Login() {
  useDocumentTitle("Sign in");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/account";

  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (field) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: FIELDS[field](value) }));
  };
  const blur = (field) => () => setErrors((err) => ({ ...err, [field]: FIELDS[field](values[field]) }));

  const submit = async (e) => {
    e.preventDefault();
    const next = Object.fromEntries(Object.entries(FIELDS).map(([f, check]) => [f, check(values[f])]));
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    setSubmitting(true);
    setFormError("");
    try {
      await login(values.email, values.password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrors(err.fieldErrors || {});
      setFormError(
        err.status === 401 ? "That email and password don't match our records. Check them and try again." : err.message
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-rise">
      <h1 className="text-3xl font-semibold sm:text-4xl">Welcome back</h1>
      <p className="mt-3 text-ink-muted">Sign in to your patient account.</p>

      <form noValidate onSubmit={submit} className="mt-8 space-y-5">
        <FormAlert>{formError}</FormAlert>
        <FormField
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          value={values.email}
          onChange={update("email")}
          onBlur={blur("email")}
          error={errors.email}
        />
        <PasswordField
          label="Password"
          name="password"
          autoComplete="current-password"
          value={values.password}
          onChange={update("password")}
          onBlur={blur("password")}
          error={errors.password}
        />
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary font-semibold text-white shadow-soft transition-colors hover:bg-primary-hover disabled:opacity-70"
        >
          {submitting && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
          {submitting ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p className="mt-8 text-center text-ink-muted">
        New here?{" "}
        <Link to="/register" className="rounded font-semibold text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
