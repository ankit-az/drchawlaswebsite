import { startTransition } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, CalendarCheck, Mail, UserRound, Pill, ArrowRight } from "lucide-react";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import { WhatsAppIcon } from "../components/common/BrandIcons";
import useAuth from "../hooks/useAuth";
import useDocumentTitle from "../hooks/useDocumentTitle";
import { whatsappLink } from "../utils/contact";
import { isStaff } from "../constants/roles";

export default function Account() {
  useDocumentTitle("Your account");
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // React Router runs navigations in a transition; doing the logout in the same
  // transition stops the protected route from redirecting to /login first.
  const signOut = () => {
    startTransition(() => {
      navigate("/", { replace: true });
      logout();
    });
  };

  const memberSince = user.created_at
    ? new Date(user.created_at).toLocaleDateString("en-IN", { month: "long", year: "numeric" })
    : null;

  return (
    <Container className="py-14 sm:py-20">
      <div className="animate-rise flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold tracking-wide text-accent-ink uppercase">Your account</p>
          <h1 className="mt-2 text-4xl font-semibold">Hello, {user.name.split(" ")[0]}</h1>
        </div>
        <Button variant="secondary" onClick={signOut}>
          <LogOut className="size-4" aria-hidden="true" />
          Sign out
        </Button>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <section className="rounded-3xl border border-line bg-surface p-7 shadow-soft lg:col-span-1" aria-labelledby="profile">
          <h2 id="profile" className="font-sans text-lg font-semibold">
            Profile
          </h2>
          <dl className="mt-5 space-y-4">
            <div className="flex items-center gap-3">
              <UserRound className="size-5 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm text-ink-muted">Name</dt>
                <dd className="font-medium">{user.name}</dd>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="size-5 text-primary" aria-hidden="true" />
              <div className="min-w-0">
                <dt className="text-sm text-ink-muted">Email</dt>
                <dd className="truncate font-medium">{user.email}</dd>
              </div>
            </div>
            {memberSince && (
              <div className="flex items-center gap-3">
                <CalendarCheck className="size-5 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-sm text-ink-muted">Member since</dt>
                  <dd className="font-medium">{memberSince}</dd>
                </div>
              </div>
            )}
          </dl>
        </section>

        <section className="rounded-3xl bg-primary p-7 text-white shadow-lift lg:col-span-2" aria-labelledby="next-visit">
          <h2 id="next-visit" className="text-2xl font-semibold text-white">
            Book your next consultation
          </h2>
          <p className="mt-3 max-w-lg text-white/80">
            Send us a message with your preferred day and time, and we&rsquo;ll confirm your slot.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="light"
              href={whatsappLink(`Hello, this is ${user.name} (${user.email}). I'd like to book a follow-up consultation.`)}
            >
              <WhatsAppIcon className="size-4" />
              Book on WhatsApp
            </Button>
            <Button to="/book" variant="outlineLight">
              Booking form
            </Button>
          </div>
        </section>
      </div>

      {isStaff(user) && (
        <section
          className="mt-6 flex flex-col gap-5 rounded-3xl border border-line bg-surface p-7 shadow-soft sm:flex-row sm:items-center"
          aria-labelledby="clinic-admin"
        >
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <Pill className="size-6" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <h2 id="clinic-admin" className="font-sans text-lg font-semibold">
              Clinic medicines
            </h2>
            <p className="mt-1 text-ink-muted">Add, edit or remove the medicines shown on the website.</p>
          </div>
          <Button to="/admin/medicines" className="self-start sm:self-auto">
            Manage medicines
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </section>
      )}
    </Container>
  );
}
