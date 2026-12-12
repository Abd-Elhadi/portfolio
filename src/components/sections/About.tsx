import { SectionHeader } from "@/components/ui/SectionHeader";
import { Journey } from "./Journey";

export const aboutParagraphs = [
  "I'm originally from Chad and currently live in the San Francisco Bay Area. My journey into software engineering has taken me across different countries, cultures and professional environments.",
  "I enjoy building software, but what interests me just as much is understanding why systems work the way they do, where they fail, and how they can be improved.",
  "Over the years, I've worked on products in insurance, finance, education and e-commerce. Today, I'm expanding that experience into distributed systems, cloud infrastructure, artificial intelligence and automation.",
  "I believe good engineering requires curiosity, patience, collaboration and the willingness to admit when there's something you don't know.",
  "Beyond technology, I value community, meaningful conversations and learning from people with different experiences.",
];

export function About({ index = "01", full = false, headingAs = "h2" as "h1" | "h2" }) {
  const paragraphs = full ? aboutParagraphs : aboutParagraphs.slice(0, 3);
  return (
    <section aria-labelledby="about-title" className="container-page py-20 md:py-28">
      <SectionHeader
        index={index}
        eyebrow="About"
        id="about-title"
        as={headingAs}
        title="The person behind the work."
      />
      <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7 md:col-start-4">
          <p className="font-display text-fg text-2xl leading-snug [text-wrap:balance] md:text-[1.75rem]">
            {paragraphs[0]}
          </p>
          <div className="prose-width text-fg-2 mt-8 space-y-5">
            {paragraphs.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-16 md:mt-20">
        <p className="eyebrow mb-4">Engineering across boundaries</p>
        <Journey />
      </div>
    </section>
  );
}
