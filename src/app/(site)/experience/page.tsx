import { ExperienceList } from "@/components/sections/Experience";
import { EducationList } from "@/components/sections/Education";
import { Capabilities } from "@/components/sections/Capabilities";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Experience",
  description:
    "Professional software engineering experience at Amanleek and Wael El-Taweel for Society Development, education and technical capabilities.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <section aria-labelledby="experience-title" className="container-page py-20 md:py-28">
        <SectionHeader
          index="01"
          eyebrow="Experience"
          as="h1"
          id="experience-title"
          title="Where I've contributed."
          intro={
            <p>
              Five years of professional engineering across insurance, finance, education and
              e-commerce, followed by graduate study.
            </p>
          }
        />
        <div className="mt-8 md:ms-[calc(25%+0.5rem)]">
          <ResumeLink variant="secondary" source="experience" label="Download the full résumé" />
        </div>
        <div className="mt-12">
          <ExperienceList detailed />
        </div>
      </section>
      <div className="border-line border-t" />
      <section aria-labelledby="education-title" className="container-page py-20 md:py-28">
        <SectionHeader index="02" eyebrow="Education" id="education-title" title="Education." />
        <div className="mt-12">
          <EducationList />
        </div>
      </section>
      <div className="border-line border-t" />
      <Capabilities index="03" />
    </>
  );
}
