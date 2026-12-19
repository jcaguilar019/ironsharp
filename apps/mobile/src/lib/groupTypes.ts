/**
 * Mirror of apps/server/src/lib/group-types.ts — keep the two in sync.
 *
 * Two kinds of group: a One-on-One (two people, with discipleship tools) and a
 * Group, any size. The stored value for a Group is "small-group", kept so no
 * existing row changed. Retired ladder values (medium / large / church) still
 * read as an ordinary Group.
 *
 * Everything size-related keys off how many people are actually in the group.
 */
export type GroupTypeConfig = {
  label: string;
  /** Shown under the label in the picker. */
  sublabel: string;
  color: string;
};

const GROUP: GroupTypeConfig = { label: "Group", sublabel: "Any size · read together", color: "#C49A78" };

export const GROUP_TYPE_CONFIG: Record<string, GroupTypeConfig> = {
  "one-on-one": { label: "One-on-One", sublabel: "Just the two of you · discipleship tools", color: "#89B4C9" },
  "small-group": GROUP,
  "medium-group": GROUP,
  "large-group": GROUP,
  community: GROUP,
};

/** Config for any stored type; unknown values read as an ordinary Group. */
export function groupTypeConfig(groupType: string): GroupTypeConfig {
  return GROUP_TYPE_CONFIG[groupType] ?? GROUP;
}

/** What someone can pick when starting a group. */
export const SELECTABLE_GROUP_TYPES = ["small-group", "one-on-one"] as const;

/**
 * Above this headcount a group stops being a room where everyone knows everyone.
 * One number behind per-person progress, nudging, "group complete", and pacing.
 * Mirrors INTIMATE_MAX on the server.
 */
export const INTIMATE_MAX = 10;

export function isIntimate(memberCount: number): boolean {
  return memberCount <= INTIMATE_MAX;
}

/**
 * The by-name "X finished" push stops here — deliberately LOWER than
 * INTIMATE_MAX. A roster of ten costs one screen; pinging ten people every time
 * one of them finishes costs ninety pushes a day. Mirrors PARTNER_PING_MAX on
 * the server, which does the enforcing — this copy exists only so the settings
 * screen can say the number out loud.
 */
export const PARTNER_PING_MAX = 5;

/**
 * Whether a group shows per-person completion — the check, the dim, the
 * unfinished-first ordering, and nudging — or an aggregate count instead.
 * Mirrored server-side in apps/server/src/routes/groups.ts.
 */
export function showsIndividualStatus(memberCount: number): boolean {
  return isIntimate(memberCount);
}

/**
 * Big groups advance a day at a time on the clock rather than waiting for
 * every member, so falling behind is normal in them. Mirrors the server.
 */
export function isCalendarPaced(memberCount: number): boolean {
  return memberCount > INTIMATE_MAX;
}

/**
 * Where a group's "open the devotional" action should land. Calendar-paced
 * groups get the day list — with people routinely behind, the honest landing
 * place is "here's where you are", not today's reading. Smaller groups go
 * straight in, since the group waits and nobody is behind by definition.
 *
 * Returns null when the group has no plan running.
 */
export function groupReadingHref(g: {
  id: string;
  members: readonly unknown[];
  plan: { id: string } | null;
}): string | null {
  if (!g.plan) return null;
  return isCalendarPaced(g.members.length)
    ? `/devotional/days/${g.plan.id}?groupId=${g.id}`
    : `/devotional/${g.plan.id}?groupId=${g.id}`;
}
