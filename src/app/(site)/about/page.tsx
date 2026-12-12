import { About } from "@/components/sections/About";
import { BeyondCode } from "@/components/sections/BeyondCode";
import { EducationList } from "@/components/sections/Education";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile } from "@/config/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Omar Abdelhadi is a software engineer from Chad, based in the San Francisco Bay Area, working across full-stack, cloud and AI systems.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <About index="01" full headingAs="h1" />
      <div className="border-line border-t" />
      <section aria-labelledby="principles-title" className="container-page py-20 md:py-28">
        <SectionHeader
          index="02"
          eyebrow="Principles"
          id="principles-title"
          title={profile.brandStatement}
          intro={<p>{profile.supportingStatement}</p>}
        />
      </section>
      <div className="border-line border-t" />
      <BeyondCode index="03" />
      <div className="border-line border-t" />
      <section aria-labelledby="education-title" className="container-page py-20 md:py-28">
        <SectionHeader index="04" eyebrow="Education" id="education-title" title="Education." />
        <div className="mt-12">
          <EducationList />
        </div>
      </section>
    </>
  );
}
