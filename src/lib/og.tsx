import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";

export const ogSize = { width: 1200, height: 630 };

async function fonts() {
  const dir = path.join(process.cwd(), "src", "styles", "og");
  const [display, mono] = await Promise.all([
    fs.readFile(path.join(dir, "space-grotesk-latin-500-normal.woff")),
    fs.readFile(path.join(dir, "ibm-plex-mono-latin-400-normal.woff")),
  ]);
  return [
    { name: "Space Grotesk", data: display, weight: 500 as const, style: "normal" as const },
    { name: "IBM Plex Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

/** Shared Open Graph card: dark surface, gold period, drafting rule. */
export async function renderOg({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#101714",
        color: "#F4F1E8",
        padding: "72px 80px",
        fontFamily: "Space Grotesk",
        backgroundImage:
          "linear-gradient(to right, rgba(244,241,232,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,232,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "IBM Plex Mono",
          fontSize: 22,
          color: "#8C9891",
          letterSpacing: 2,
        }}
      >
        <span>{eyebrow.toUpperCase()}</span>
        <span>OMAR ABDELHADI</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 28 ? 76 : 96,
            lineHeight: 1.02,
            letterSpacing: -2,
          }}
        >
          <span>{title}</span>
          <span style={{ color: "#C6A46C" }}>.</span>
        </div>
        <div style={{ marginTop: 28, fontSize: 34, color: "#A8B4AC", maxWidth: 960 }}>
          {subtitle}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          fontFamily: "IBM Plex Mono",
          fontSize: 20,
          color: "#8C9891",
        }}
      >
        <div style={{ width: 64, height: 2, background: "#C6A46C" }} />
        <span>Always building. Always learning.</span>
      </div>
    </div>,
    { ...ogSize, fonts: await fonts() },
  );
}
