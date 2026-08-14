import Image from "next/image";
import { AtSign } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/lib/site";

export function Instagram() {
  if (!site.flags.showInstagram || site.instagram.posts.length === 0) {
    return null;
  }

  return (
    <Container as="section" className="py-20 sm:py-28">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Instagram"
          title="Follow the kitchen."
          description={`Fresh plates and service notes from ${site.instagram.handle}.`}
        />
        <a
          href={site.instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <AtSign className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          Follow {site.instagram.handle}
        </a>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
        {site.instagram.posts.map((post) => (
          <li key={post.id}>
            <a
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-square overflow-hidden no-underline"
            >
              <Image
                src={post.image.src}
                alt={post.image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </a>
          </li>
        ))}
      </ul>
    </Container>
  );
}
