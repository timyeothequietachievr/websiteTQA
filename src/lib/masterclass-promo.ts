/**
 * Monthly masterclass promo — single switch for the sitewide toaster.
 *
 * Modes:
 * - "live"   → weeks before the session: date + title → /masterclass landing
 * - "replay" → after the session: send people to /masterclass (Watch the replay CTAs)
 *
 * When Tim asks to "post up the replay" → set mode to "replay".
 * When promoting the next live session → set mode to "live", update toaster lines / sessions.
 *
 * `/masterclassreplay` stays a separate EO gate for people who can't attend during lead-up.
 */
export type MasterclassPromoMode = "live" | "replay";

export type MasterclassSession = {
  /** Short label shown as the clickable time link in the toaster (live dual-session layout). */
  label: string;
  /** Prefer /masterclass so the landing page owns RSVP; short links stay for ads. */
  href: string;
};

export const MASTERCLASS_PROMO = {
  /** Flip this when switching between live RSVP and replay signup. */
  mode: "replay" as MasterclassPromoMode,

  /** Primary live destination — the /masterclass landing page. */
  liveUrl: "/masterclass",

  /** After the session: toaster → /masterclass (page CTAs open EO → YouTube). */
  replayPath: "/masterclass",

  /** Sitewide toaster — short replay line (arrow rendered by the banner). */
  toasterLine1: "Watch the Masterclass replay",
  toasterLine2: "",

  /**
   * Live RSVP options — one link per time slot.
   * Unused while mode is "replay" (Session 1 / Session 2 hidden).
   */
  sessions: [] as MasterclassSession[],
} as const;

export function getMasterclassPromoHref(): string {
  return MASTERCLASS_PROMO.mode === "live"
    ? MASTERCLASS_PROMO.liveUrl
    : MASTERCLASS_PROMO.replayPath;
}

export function getMasterclassRedirectDestination(): string {
  return getMasterclassPromoHref();
}
