import { ArrowLeft, Construction } from "lucide-react";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import useDocumentTitle from "../hooks/useDocumentTitle";

// Shown in place of sign in, account and admin pages while the backend is off
// (see constants/features.js).
export default function UnderDevelopment() {
  useDocumentTitle("Under development");
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary">
        <Construction className="size-6" aria-hidden="true" />
      </span>
      <h1 className="mt-5 text-3xl font-semibold sm:text-4xl">Online accounts are under development</h1>
      <p className="mt-4 max-w-md text-ink-muted">
        Signing in isn&rsquo;t available yet. You can still book a consultation or call the clinic.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button to="/book">Book appointment</Button>
        <Button to="/" variant="secondary">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Button>
      </div>
    </Container>
  );
}
