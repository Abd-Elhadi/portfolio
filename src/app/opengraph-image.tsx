import { renderOg, ogSize } from "@/lib/og";

export const alt = "Omar Abdelhadi, software engineer in the San Francisco Bay Area";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Software engineer · SF Bay Area",
    title: "Omar Abdelhadi",
    subtitle: "Software engineer. Curious by nature.",
  });
}
