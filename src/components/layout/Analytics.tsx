import Script from "next/script";
import { site } from "@/config/site";

/** Loads a privacy-friendly analytics script only when configured. */
export function Analytics() {
  const { provider, domain, src, websiteId } = site.analytics;
  if (provider === "plausible" && domain) {
    return (
      <Script
        defer
        data-domain={domain}
        src={src || "https://plausible.io/js/script.js"}
        strategy="afterInteractive"
      />
    );
  }
  if (provider === "umami" && websiteId && src) {
    return <Script defer data-website-id={websiteId} src={src} strategy="afterInteractive" />;
  }
  return null;
}
