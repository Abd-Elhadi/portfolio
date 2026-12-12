import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { Capabilities } from "@/components/sections/Capabilities";
import { Exploring } from "@/components/sections/Exploring";
import { BeyondCode } from "@/components/sections/BeyondCode";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { JsonLd } from "@/components/layout/JsonLd";
import { personJsonLd, websiteJsonLd } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <Hero />
      <Impact />
      <About index="01" />
      <div className="border-line border-t" />
      <Work index="02" />
      <div className="border-line border-t" />
      <Experience index="03" />
      <div className="border-line border-t" />
      <Capabilities index="04" />
      <div className="border-line border-t" />
      <Exploring index="05" />
      <div className="border-line border-t" />
      <BeyondCode index="06" />
      <div className="border-line border-t" />
      <ContactCTA index="07" />
    </>
  );
}
