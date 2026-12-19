import { hasPro, type MembershipTier } from "./tiers.js";

/**
 * The tier the user effectively has right now. A paid membership whose
 * `membershipExpiresAt` has passed counts as Free; expiry is the (passive)
 * downgrade trigger.
 */
export function effectiveTier(p: {
  membershipTier: string;
  membershipExpiresAt: Date | null;
}): MembershipTier {
  if (p.membershipExpiresAt && p.membershipExpiresAt.getTime() < Date.now()) {
    return "free";
  }
  return p.membershipTier as MembershipTier;
}

/** Whether this profile has Pro right now, expiry included. */
export function isPro(p: { membershipTier: string; membershipExpiresAt: Date | null }): boolean {
  return hasPro(effectiveTier(p));
}
