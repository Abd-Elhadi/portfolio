import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { inter, plexArabic, plexMono, spaceGrotesk } from "./fonts";
import { site } from "@/config/site";
import { profile } from "@/config/profile";
import { defaultLocale, localeMeta } from "@/i18n/config";
import { ThemeScript } from "@/components/layout/ThemeScript";
import { Analytics } from "@/components/layout/Analytics";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: site.titleTemplate },
  description: site.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: profile.name,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101714" },
    { media: "(prefers-color-scheme: light)", color: "#F4F1E8" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = localeMeta[defaultLocale];
  return (
    <html
      lang={locale.htmlLang}
      dir={locale.dir}
      suppressHydrationWarning
      className={cn(spaceGrotesk.variable, inter.variable, plexMono.variable, plexArabic.variable)}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="bg-bg text-fg min-h-dvh">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
