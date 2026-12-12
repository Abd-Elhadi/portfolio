import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactActions } from "@/components/contact/ContactActions";
import { ContactForm } from "@/components/contact/ContactForm";
import { contactIntro } from "@/components/sections/ContactCTA";
import { Availability } from "@/components/sections/Hero";
import { contactFormConfig } from "@/lib/contact-config";
import { profile } from "@/config/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Omar Abdelhadi by email or LinkedIn, download his résumé or save his contact card.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-title" className="container-page py-20 md:py-28">
      <SectionHeader
        index="01"
        eyebrow="Contact"
        as="h1"
        id="contact-title"
        title="Good conversations lead to good things."
        intro={<p>{contactIntro}</p>}
      />
      <div className="mt-8 md:ms-[calc(25%+0.5rem)]">
        <Availability />
        <p className="meta mt-2">{profile.location.display}</p>
      </div>
      <div className="mt-14 grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5 md:col-start-4">
          <ContactActions source="contact" />
        </div>
        {contactFormConfig.enabled ? (
          <div className="md:col-span-4">
            <h2 className="eyebrow mb-6">Or send a message here</h2>
            <ContactForm />
          </div>
        ) : null}
      </div>
    </section>
  );
}
