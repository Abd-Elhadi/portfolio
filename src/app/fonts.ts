import localFont from "next/font/local";

/** Self-hosted fonts. Files come from @fontsource packages (OFL licensed). */
export const spaceGrotesk = localFont({
  src: "../styles/fonts/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const inter = localFont({
  src: "../styles/fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const plexMono = localFont({
  src: [
    {
      path: "../styles/fonts/ibm-plex-mono-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../styles/fonts/ibm-plex-mono-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-plex-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

/** Only downloaded by pages that render Arabic text. */
export const plexArabic = localFont({
  src: "../styles/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2",
  weight: "400",
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});
