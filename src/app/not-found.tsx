import { ActionLink } from "@/components/ui/action-link";

export default function NotFound() {
  return (
    <section className="section shell not-found">
      <h1>Page not found</h1>
      <p>Check the address or return to the homepage.</p>
      <ActionLink href="/">Go to Home</ActionLink>
    </section>
  );
}
