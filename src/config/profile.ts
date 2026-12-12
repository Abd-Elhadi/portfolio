/**
 * Single source of truth for Omar's public profile.
 *
 * Edit this file to update contact details, availability or work
 * authorization. Every page, the vCard, structured data and the
 * /connect page read from here.
 *
 * Empty strings mean "not supplied yet". Components hide anything empty,
 * so nothing unfinished reaches production visitors.
 */

export type SocialKey = "github" | "linkedin" | "email";

export const profile = {
  name: "Omar Abdelhadi",
  preferredName: "Omar",
  /** Full legal name, used only as alternateName in structured data. */
  alternateNames: ["Oumar Mahamat Abdelhadi", "Omar Abdel-Hadi"],
  role: "Software Engineer",
  tagline: "Software engineer. Curious by nature.",
  brandStatement: "Always building. Always learning.",
  supportingStatement:
    "I am a software engineer interested in building reliable systems, solving meaningful problems and understanding how technology works beneath the surface.",
  location: {
    display: "San Francisco Bay Area, California",
    short: "SF Bay Area",
    region: "CA",
    country: "US",
  },
  origin: "Chad",

  availability: {
    open: true,
    label: "Open to engineering opportunities",
  },

  /**
   * Work authorization. Keep wording factual and set `show` to false to
   * remove it everywhere without touching components.
   */
  workAuthorization: {
    show: false,
    lines: [
      "Authorized to work in the United States",
      "No employer sponsorship required under current work authorization",
    ],
  },

  contact: {
    /** TODO(content): add a public email address. Hidden while empty. */
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    /** Never publish a private phone number without approval. */
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  },

  social: {
    github: { label: "GitHub", handle: "Abd-Elhadi", url: "https://github.com/Abd-Elhadi" },
    linkedin: { label: "LinkedIn", handle: "hadiaom", url: "https://www.linkedin.com/in/hadiaom/" },
  },

  resume: {
    path: "/resume.pdf",
    downloadName: "Omar-Abdelhadi-Resume.pdf",
  },

  languages: [
    { code: "en", name: "English", native: "English", greeting: "Hello." },
    { code: "fr", name: "French", native: "Français", greeting: "Bonjour." },
    { code: "ar", name: "Arabic", native: "العربية", greeting: "مرحباً.", dir: "rtl" as const },
  ],

  /** Real photograph. Leave src empty until one is supplied; never use stock imagery. */
  photo: {
    src: "/images/personal/omar.png",
    alt: "Portrait of Omar Abdelhadi",
    width: 960,
    height: 1200,
  },
} as const;

export type Profile = typeof profile;
