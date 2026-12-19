/**
 * Membership, simplified (2026-12-19). Mirrors apps/server/src/lib/tiers.ts.
 *
 * IronSharp is free: every feature is open to everyone. Two things are Pro —
 * Commute Mode and creating your own devotional — and Pro isn't for sale yet.
 * The people who hold it today are the team's testers. Any stored tier other
 * than "free" counts as Pro, so no account had to change.
 */
export type MembershipTier = "free" | "connect" | "sharpen" | "family";

export function hasPro(tier: string | null | undefined): boolean {
  return !!tier && tier !== "free";
}

/**
 * Whether this profile has Pro right now. An expired paid membership counts as
 * Free. Mirrors isPro() on the server.
 */
export function isPro(
  p: { membershipTier: MembershipTier; membershipExpiresAt: string | null } | null | undefined
): boolean {
  if (!p) return false;
  if (p.membershipExpiresAt && new Date(p.membershipExpiresAt).getTime() < Date.now()) return false;
  return hasPro(p.membershipTier);
}

export const PLAN_NAMES = { free: "Free", pro: "Pro" } as const;

/** What everyone gets. Shown on the membership screen and at the end of onboarding. */
export const FREE_FEATURES = [
  "Every reading plan in the library",
  "Groups of any size",
  "One-on-one discipleship tools",
  "Your Bible Journey",
  "Church devotionals and discussion",
];

/** What Pro adds. Coming soon; not for sale yet. */
export const PRO_FEATURES = [
  "Commute Mode: listen and answer out loud, hands-free",
  "Create your own devotional",
];

export const PRO_ACCENT = "#C49A78";
