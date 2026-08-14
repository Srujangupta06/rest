import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

export function StoryTeaser() {
  return (
    <Container
      as="section"
      id="our-story"
      className="scroll-mt-28 py-20 sm:py-28"
    >
      <SectionHeading
        eyebrow="Our story"
        title="A quieter kind of dinner."
        description={site.story.teaser}
      />
      <div className="mt-8">
        <Button
          href="/about"
          variant="secondary"
          iconEnd={<ArrowRight strokeWidth={1.75} />}
        >
          About the restaurant
        </Button>
      </div>
    </Container>
  );
}
