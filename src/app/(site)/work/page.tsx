import { Work } from "@/components/sections/Work";
import { Capabilities } from "@/components/sections/Capabilities";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Projects by Omar Abdelhadi: an agentic AI interview coach, a real-time study platform on AWS, Spring Boot microservices and more, with architecture diagrams.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <Work index="01" headingAs="h1" />
      <div className="border-line border-t" />
      <Capabilities index="02" />
    </>
  );
}
