/**
 * Group kinds and the size rules (simplified 2026-12-19).
 *
 * There are two kinds of group:
 *   one-on-one   — two people, a discipling relationship. The discipleship
 *                  tools key off it, so it stays exactly two.
 *   small-group  — labelled just "Group". Any size the people in it want.
 *
 * The stored value "small-group" is kept so no existing row changes. The old
 * size ladder (medium / large / church) is gone; those values are still read
 * as an ordinary group if one ever turns up.
 *
 * Everything that used to depend on a group's type now depends on how many
 * people are actually in it, using the two numbers below.
 *
 * Mirrored in apps/mobile/src/lib/groupTypes.ts — keep the two in sync.
 */

/** What a member can create. */
export const GROUP_TYPES = ["one-on-one", "small-group"] as const;

export type GroupType = (typeof GROUP_TYPES)[number];

/** A one-on-one is just the two of you. */
export const ONE_ON_ONE_MAX = 2;

/**
 * Above this headcount a group stops being a room where everyone knows
 * everyone. The line behind per-person progress on screen, nudging, the "group
 * complete" moment, and pacing (see below).
 */
export const INTIMATE_MAX = 10;

/** Whether a group of this size is still small enough for by-name features. */
export function isIntimate(memberCount: number): boolean {
  return memberCount <= INTIMATE_MAX;
}

/**
 * The by-name "X finished their day" ping stops here — LOWER than INTIMATE_MAX,
 * deliberately (Juan, 2026-07-31, reaffirmed 2026-08-25 and 2026-12-19).
 *
 * Showing ten faces on a roster costs one screen. Pinging ten people every time
 * any of them finishes costs ninety notifications a day, because the volume is
 * the square of the group, not the size of it. So a 6-to-10 group names names on
 * its roster and stays quiet in your pocket.
 */
export const PARTNER_PING_MAX = 5;

export function sendsPartnerPing(memberCount: number): boolean {
  return memberCount <= PARTNER_PING_MAX;
}

/**
 * Why a new member can't join, or null if they can. Only a one-on-one has a
 * ceiling; a third person is turned away rather than quietly switching off the
 * discipleship tools mid-relationship.
 */
export function joinBlockedReason(groupType: string, newSize: number): string | null {
  if (groupType === "one-on-one" && newSize > ONE_ON_ONE_MAX) {
    return "A one-on-one is just the two of you. Start a group to read with more people.";
  }
  return null;
}

// ─── Pacing ───────────────────────────────────────────────────────────────────

/**
 * How a group's shared plan day moves forward.
 *
 * `convoy` — the day advances once every member has finished it. Waiting for the
 * last person is the point, and in a room this small it's a reachable moment.
 *
 * `calendar` — the day advances once per local day, no matter who finished. In a
 * big group someone is always lagging, so an all-members gate would leave it
 * permanently a day behind.
 *
 * Decided by headcount: up to INTIMATE_MAX waits for everyone, above it runs on
 * the clock. A group that grows past ten switches over, and switches back if it
 * shrinks. Both paces stamp the day's start time, so the switch is seamless.
 */
export type GroupPacing = "convoy" | "calendar";

export function pacingFor(memberCount: number): GroupPacing {
  return memberCount > INTIMATE_MAX ? "calendar" : "convoy";
}

export function isCalendarPaced(memberCount: number): boolean {
  return pacingFor(memberCount) === "calendar";
}
