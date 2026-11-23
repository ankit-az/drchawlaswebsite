import { ArrowLeft } from "lucide-react";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-serif text-7xl font-semibold text-primary/25">404</p>
      <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">We couldn&rsquo;t find that page</h1>
      <p className="mt-4 max-w-md text-ink-muted">The link may be old or mistyped. Head back home or book a consultation.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button to="/">
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Button>
        <Button to="/book" variant="secondary">
          Book appointment
        </Button>
      </div>
    </Container>
  );
}
