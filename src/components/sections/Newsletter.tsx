import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";

export function Newsletter() {
  if (!site.flags.showNewsletter) {
    return null;
  }

  return (
    <section className="border-t border-border bg-surface py-20 sm:py-28">
      <Container>
        <NewsletterForm
          heading={site.newsletter.heading}
          description={site.newsletter.description}
        />
      </Container>
    </section>
  );
}
