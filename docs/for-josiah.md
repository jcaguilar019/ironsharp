# For Josiah

Things that can't ship over the air, or need Josiah's call. One line each.

- **TESTFLIGHT FROM BRANCH `sdk-58` (2026-12-19, Juan's ask).** Everything Juan
  tested today lives on `sdk-58` (pushed), not `main`. It is a native build, not
  an OTA: Expo SDK 54 → 58 (React Native 0.81 → 0.88, React 19.3, expo-router 58,
  reanimated 4.7, gesture-handler 3.3, NativeWind 4.2.7 with
  react-native-css-interop pinned at the root). The App Store's Expo Go only runs
  SDK 58 now, which is what forced it.
  - **What's in it:** Home and the Plans tab rebuilt on one shared grouped-list
    component; Appearance cut to Automatic (follows the phone: Steel Grey light,
    Charcoal dark) plus Steel Grey, Charcoal, Sage, Blush, with anyone on a
    removed theme moved to Automatic; personal plans have no one-reading-a-day
    limit (groups keep it); Commute Mode reads the actual passage, can no longer
    hang on a failed listen turn, re-asks once on silence, and lets answers be
    edited on the summary.
  - **Fixed for RN 0.88:** `InteractionManager` is gone (new-group screen);
    expo-router `Link` needed `cssInterop` or text links rendered invisible; three
    copies of react-native were installed until a clean lockfile.
  - **Known, type-only:** `tsc` reports ~650 errors, nearly all NativeWind's
    `className` types not matching RN 0.88's, plus ref types. The app runs in
    Expo Go 58; EAS doesn't run tsc, but CI on this branch fails until the types
    are sorted. Don't merge to `main` until then.
  - **Not verified on a real build:** speech recognition (expo-speech-recognition
    3.1.3 against SDK 58), push notifications, audio, image picker. Run
    `npx expo install --check` (it flags 2 packages) and `npx expo-doctor` first.
  - **Server:** nothing new needed for this build, but the free-app server changes
    from earlier on `main` (tiers, groups, TTS Pro check) still need Railway to
    deploy. Ship the server before the app.
  - **Content:** seven new New Testament plans (Hebrews through Jude, 34 days) are
    in `seed-data.ts` marked `adminOnly`, **not loaded**. Juan is holding the
    database write; don't run `db:seed` until he says.
  - If the SDK jump is too risky right now, `main` can still go out as an OTA to
    existing builds, without today's polish.

- ~~Rewrite the 63 themed devotional days.~~ **Dropped 2026-08-24 — the six plans were deleted instead.** Juan's call: start fresh rather than rework drafts written before the July 30 rules. The library is books of the Bible only for now. Their writing is archived at `apps/server/archive/themed-plans-2026-08-24.json` (all 63 days, reflections and questions) if any of it is ever worth mining. The 33 reflections written in them were test entries — Juan's two accounts, Josiah, and one of Sarah's.

- **New themed plans get a soft launch.** Plans now carry an `admin_only` flag: on means the team sees it in the library and can read it, nobody else knows it exists, and it can't be started personally or assigned to a group. Turn it off when a plan is ready and it appears for everyone — no deploy. Set it in the database; there's no UI for it yet. Nothing is flagged right now.

- **START HERE — Railway has not deployed since early August.** Pushes to `main`
  are not being picked up. As of 2026-09-07 production is still serving a build
  from before 2026-08-06, and **five commits are waiting**: the Bible-order plan
  sorting, the themed-plan cleanup, the `admin_only` flag, the group size ladder,
  and the notification fix. Ruled out on our side — every commit is on
  `origin/main`, `main` is the only branch, the build passes and all 27 server
  tests pass locally.

  Needs someone in the Railway dashboard to check the service's deploy history
  and either redeploy or turn auto-deploy back on. Juan's ask (2026-09-07): get
  this deployed and clear whatever is wrong, so he can pick the app back up from
  a clean, working baseline.

  **How to tell whether it worked:** open
  `https://ironsharp-production.up.railway.app/health` in any browser.
  - `{"ok":true}` alone → still the old build; the deploy did not run.
  - `{"ok":true,"commit":"...","branch":"main","startedAt":"..."}` → it landed,
    and `commit` says which one. Compare it to the newest hash on `main`.

  `startedAt` moves on every redeploy even when the commit doesn't, which
  separates "Railway ignored the push" from "Railway redeployed and was already
  current."

  Note: database changes were never blocked by this, so the deleted themed plans
  and the regrouped group types are already live. Only code-side changes are
  waiting.

  **2026-12-19: the waiting pile grew.** The free-app pass (see the next item)
  is on `main` too. Deploy the **server first, then publish the app update**:
  the new app assumes the server no longer caps groups or plans, and an app
  that's ahead of its server will show "free" while the old server still says
  "group is full".

- **IronSharp is free now (2026-12-19).** Everything is open to everyone: no
  3-plans-a-month limit, no group size caps, discipler tools for all. Pro =
  Commute Mode + create-your-own-devotional, shown as "coming soon", not for
  sale. Any stored tier other than `free` counts as Pro, so the five Family
  testers keep it and no account rows changed. Groups are One-on-One or Group
  (stored as `small-group`, any size); the size ladder is gone and pacing,
  per-person progress and nudging key off headcount (over 10 = on the clock).
  Notification limits unchanged (5 / 10).
  - **All app changes are JS-only** — `eas update` ships them, no new build.
  - **Removed, on purpose:** the hard-coded promo codes (they were readable in
    this public repo, so anyone could have given themselves Family), the family
    code that blocked middle schoolers at sign-up, the 15-day upgrade pop-up,
    and the dead Listen Only button. To make someone a tester now, set their
    `membership_tier` to `family` in the database.
  - **Left in the database, harmless:** `plan_unlocks_*`, `family_code`,
    `family_account_id`, `promo_redemptions`. Nothing reads them anymore.
  - **Commute Mode's cloud voice now refuses non-Pro accounts** on the server
    (they fall back to the phone's voice). It used to be open to everyone.
  - **Confirm `support@ironsharp.app` actually receives mail.** The Help Center
    sends people there.

- ~~Verse numbers drift after a gap in the stored text.~~ **FIXED 2026-12-19.** Compared every KJV chapter against the BBE copy and a public KJV. Exactly six verses are missing: Matthew 2:16, 22:1, 26:38 and Mark 4:40, 7:11, 8:8 (all six sit on a line break in the source, so the import likely dropped them). **APPLIED 2026-12-19** (all six, one checked transaction; Matthew and Mark now match verse-for-verse). The same fix is kept as `apps/server/drizzle/0009_kjv_missing_verses.sql`; it is guarded and does nothing if run again. Three chapters run one verse long — 1 Samuel 20, 1 Kings 22, Revelation 12 — but that's versification (the last verse split differently), no words missing, left alone.
- **App Store / Google Play checklist (2026-12-19).**
  - **Needs a privacy policy link.** Both stores require one in the listing,
    and Apple also wants it reachable inside the app. There's none in the app
    today. Once there's a URL, it goes on the Profile tab next to Help Center.
  - **Account deletion:** present (Profile → Delete Account), which both stores require.
  - **Contrast:** light themes' accent and gray text were 2:1–3.7:1; raised to
    at least 4.5:1, the readability bar Apple and Google point to. Same hues.
  - **"Coming soon":** Apple can reject buttons for features that aren't
    available. Free members no longer see the Commute Mode button at all; the
    only mention of Pro is an information card on the Membership screen, with
    no purchase button. If Pro ever goes on sale, it has to be through Apple's
    and Google's own in-app purchase.
  - **Sign in with Apple** isn't required while email/password is the only
    sign-in. Adding Google sign-in would make it required.
- **Expo SDK 54 is four versions behind (found 2026-12-19).** The App Store's
  Expo Go is now SDK 58 and refuses to open this project, so local phone
  testing is blocked until either the SDK is upgraded (54 → 58, native, needs
  a real build and a careful pass over every native package) or the team uses a
  development build / your Mac's iOS Simulator. Stores also raise their minimum
  SDK requirements over time, so this upgrade is coming either way.
- **Crash reporting (Sentry).** When a page breaks on someone's phone, nothing tells us — the error goes to a developer console nobody is attached to. Native package, so it needs a build. Deferred 2026-08-06.
- **Photo picker packages — FIXED in code 2026-08-06, needs a build to confirm.** The root list was still asking for the old `expo-image-picker` / `expo-image-manipulator` while the mobile list had the current ones, so both versions sat on disk — the same two-copies setup that caused the Completed Plans crash. Stale entries removed, lockfile re-synced, one version of each remains. **Josiah: install from the lockfile on a clean tree before the next build** — the duplicate only ever existed on a build machine last time.
- **Sign-in package was unpinned.** `@neondatabase/auth` was set to `latest` in the mobile list, so two machines installing a week apart could get different versions of a beta auth SDK. Pinned to `0.3.0-beta` in both lists 2026-08-06 (matching what was already installed and locked). Nothing to do unless you want a newer one.
