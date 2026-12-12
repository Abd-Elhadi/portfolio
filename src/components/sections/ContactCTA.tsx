import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactActions } from "@/components/contact/ContactActions";

export const contactIntro =
  "Whether you're building something interesting, hiring an engineer, exploring a technical problem or simply want to connect, I'd love to hear from you.";

export function ContactCTA({ index = "07" }: { index?: string }) {
  return (
    <section aria-labelledby="contact-title" className="container-page py-20 md:py-28">
      <SectionHeader
        index={index}
        eyebrow="Contact"
        id="contact-title"
        title="Good conversations lead to good things."
        intro={<p>{contactIntro}</p>}
      />
      <div className="mt-12 md:ms-[calc(25%+0.5rem)] md:max-w-2xl">
        <ContactActions source="home" />
      </div>
    </section>
  );
}
