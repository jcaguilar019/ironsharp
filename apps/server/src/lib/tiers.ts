/**
 * Membership, simplified (2026-12-19).
 *
 * The app is free. Every feature people can reach is open to everyone, with no
 * caps on groups, plans or discipleship. Two things are Pro: Commute Mode (paid
 * cloud narration) and creating your own devotional (AI generation). Pro isn't
 * for sale yet; the people who hold it are the team's testers.
 *
 * The four stored tier values predate this and are kept as-is so no account
 * changes. Any value other than "free" counts as Pro.
 */
export type MembershipTier = "free" | "connect" | "sharpen" | "family";

/** Whether this tier unlocks the Pro features. */
export function hasPro(tier: string | null | undefined): boolean {
  return !!tier && tier !== "free";
}
