/**
 * Monthly masterclass promo — single switch for the sitewide toaster.
 *
 * Modes:
 * - "live"   → weeks before the session: date + title → /masterclass landing
 * - "replay" → after the session: sitewide toaster → /masterclass (marketing page)
 *
 * `/masterclass` uses its own short top bar (“Watch the Masterclass replay”) → /masterclassreplay.
 * Page CTAs on /masterclass also go to /masterclassreplay (EO email gate → YouTube).
 *
 * When Tim asks to "post up the replay" → set mode to "replay".
 * When promoting the next live session → set mode to "live", update toaster lines / sessions.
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

  /** Primary landing — live RSVP and sitewide replay toaster both send here. */
  liveUrl: "/masterclass",

  /**
   * Dedicated EO email gate (popup → YouTube).
   * Used by /masterclass page toaster + CTAs — not the sitewide toaster.
   */
  replayPath: "/masterclassreplay",

  /**
   * Sitewide toaster copy — line 1 (lead) then line 2 (title).
   * /masterclass replaces this with its own short top bar.
   */
  toasterLine1: "Watch Masterclass Replay:",
  toasterLine2:
    "How I went from Overlooked to $300k Principal & Leadership Roles in Tech",

  /**
   * Live RSVP options — one link per time slot.
   * Unused while mode is "replay" (Session 1 / Session 2 hidden).
   */
  sessions: [] as MasterclassSession[],
} as const;

/** Sitewide toaster destination: live or marketing landing — never the EO gate. */
export function getMasterclassPromoHref(): string {
  return MASTERCLASS_PROMO.liveUrl;
}

export function getMasterclassRedirectDestination(): string {
  return getMasterclassPromoHref();
}
