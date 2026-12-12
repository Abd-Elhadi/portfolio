/**
 * Privacy-conscious analytics. A no-op unless a provider is configured
 * through environment variables. Only aggregate, named events are sent;
 * no identifiers, no fingerprinting.
 */
export type AnalyticsEvent =
  | "resume_download"
  | "project_visit"
  | "contact_click"
  | "linkedin_click"
  | "github_click"
  | "vcard_download"
  | "email_copy";

type PlausibleFn = (event: string, options?: { props?: Record<string, string> }) => void;
type UmamiObj = { track: (event: string, data?: Record<string, string>) => void };

export function track(event: AnalyticsEvent, props?: Record<string, string>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { plausible?: PlausibleFn; umami?: UmamiObj };
  try {
    if (w.plausible) w.plausible(event, props ? { props } : undefined);
    else if (w.umami) w.umami.track(event, props);
  } catch {
    /* analytics must never break the page */
  }
}
