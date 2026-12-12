import { profile } from "@/config/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

const values = [
  {
    title: "Continuous learning",
    text: "Moving into unfamiliar disciplines, from distributed systems to robotics, and being honest about where I'm still a beginner.",
  },
  {
    title: "Multilingual communication",
    text: "I speak Arabic, French and English, and I work comfortably across all three.",
  },
  {
    title: "Community and conversation",
    text: "Meeting people from different backgrounds and learning from them, whatever their position.",
  },
  {
    title: "Technology in the real world",
    text: "Understanding how technology changes real-world operations, beyond the screen.",
  },
];

export function BeyondCode({ index = "06" }: { index?: string }) {
  return (
    <section aria-labelledby="beyond-title" className="container-page py-20 md:py-28">
      <SectionHeader
        index={index}
        eyebrow="Beyond the code"
        id="beyond-title"
        title="Beyond the code."
      />
      <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4 md:col-start-4">
          <p className="eyebrow mb-4">Languages</p>
          <ul className="space-y-4">
            {profile.languages.map((l) => (
              <li
                key={l.code}
                className="border-line flex items-baseline justify-between gap-4 border-b pb-3"
              >
                <span
                  lang={l.code}
                  dir={"dir" in l ? l.dir : "ltr"}
                  className="font-display text-fg text-2xl"
                >
                  {l.native}
                </span>
                <span lang={l.code} dir={"dir" in l ? l.dir : "ltr"} className="text-fg-2">
                  {l.greeting}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="grid gap-8 sm:grid-cols-2 md:col-span-5">
          {values.map((v) => (
            <li key={v.title}>
              <h3 className="font-display text-fg text-lg">{v.title}</h3>
              <p className="text-fg-2 mt-2 text-sm">{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
