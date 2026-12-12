/**
 * Internationalization groundwork.
 *
 * The site ships in English today. French and Arabic can be added by
 * creating dictionaries and enabling them in `enabledLocales`. Layouts
 * already read `dir` from here, and components use logical CSS
 * properties (ps/pe, ms/me, start/end) so right-to-left works without rewrites.
 */
export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
export const enabledLocales: readonly Locale[] = ["en"];

export const localeMeta: Record<Locale, { dir: "ltr" | "rtl"; htmlLang: string; label: string }> = {
  en: { dir: "ltr", htmlLang: "en", label: "English" },
  fr: { dir: "ltr", htmlLang: "fr", label: "Français" },
  ar: { dir: "rtl", htmlLang: "ar", label: "العربية" },
};
