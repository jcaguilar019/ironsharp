import { Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { BookOpen, CheckCircle2, ChevronRight, Globe, Users } from "lucide-react-native";
import { Button } from "@/components/Button";
import { ScreenHeader } from "@/components/ScreenHeader";
import { PopIn } from "@/components/PopIn";
import { Screen } from "@/components/Screen";
import { StreakFlame } from "@/components/StreakFlame";
import { Avatar } from "@/components/Avatar";
import { useThemeColor } from "@/components/useThemeColor";
import { useProfile, useActiveDevotional, useCommunityToday, useDiscipleships, useGroups } from "@/lib/queries";
import { groupReadingHref } from "@/lib/groupTypes";
import { useLocalDoneToday } from "@/lib/useLocalDoneToday";

export default function HomeScreen() {
  const router = useRouter();
  const profile = useProfile();
  const { data: active } = useActiveDevotional();
  // Server `doneToday` covers fresh installs; the local lock covers the
  // evening gap when the UTC day has rolled over but the user's hasn't.
  const localDone = useLocalDoneToday(active?.planId, undefined, active?.currentDay);
  const doneToday = !!active?.doneToday || localDone;
  const community = useCommunityToday();
  const todayDevo = community.data?.devotional ?? null;
  const communityResponded = !!community.data?.myResponse;
  const communityCount = community.data?.feed?.length ?? 0;
  const discipleships = useDiscipleships();
  const activeDiscs = (discipleships.data ?? []).filter((r) => r.status === "active");
  const groups = useGroups();
  // When there's no personal plan, the Home card falls back to the first group
  // reading — a group-only user has "time with God" today too, not "Choose a Plan".
  const groupReadings = (groups.data ?? []).filter((g) => g.plan);
  const groupReading = active ? null : (groupReadings[0] ?? null);
  // Group readings not already in the hero card get compact rows below it —
  // the group is waiting on you, so it must stay visible on Home.
  const secondaryGroups = groupReadings.filter((g) => g.id !== groupReading?.id);
  const myId = profile.data?.userId;
  const groupDone = !!groupReading?.members.find((m) => m.userId === myId)?.doneToday;
  const cardDone = active ? doneToday : groupDone;
  const primary = useThemeColor("primary");
  const muted = useThemeColor("muted-foreground");
  const primaryFg = useThemeColor("primary-foreground");

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const dateLine = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  const firstName = (profile.data?.displayName ?? "Friend").split(" ")[0];
  const streak = profile.data?.streakCount ?? 0;

  const heroHref = active
    ? `/devotional/${active.planId}`
    : groupReading
      ? (groupReadingHref(groupReading) ?? "/plans")
      : "/plans";
  const hasReading = !!active || !!groupReading;

  // Everything below the main card is one grouped list, like iOS Settings:
  // rows separated by hairlines inside a single card instead of a stack of boxes.
  type Row = { key: string; onPress: () => void; label: string; left: React.ReactNode; title: string; subtitle: string; right: React.ReactNode };
  const rows: Row[] = [
    ...activeDiscs.map((disc) => ({
      key: `d-${disc.id}`,
      onPress: () => router.push(`/discipleship/${disc.id}`),
      label: `Open discipleship with ${disc.counterpart.displayName}`,
      left: <Avatar name={disc.counterpart.displayName} url={disc.counterpart.avatarUrl} accent={primary} />,
      title: disc.counterpart.displayName,
      subtitle: disc.role === "discipler" ? "You're discipling them" : "Your discipler",
      right:
        disc.unreadCount > 0 ? (
          <View className="h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5">
            <Text className="font-sans-bold text-[11px] text-primary-foreground">{disc.unreadCount}</Text>
          </View>
        ) : (
          <ChevronRight size={18} color={muted} />
        ),
    })),
    ...secondaryGroups.map((g) => {
      const done = !!g.members.find((m) => m.userId === myId)?.doneToday;
      return {
        key: `g-${g.id}`,
        onPress: () => router.push(groupReadingHref(g) ?? "/plans"),
        label: `Open ${g.name}'s reading`,
        left: (
          <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Users size={18} color={primary} />
          </View>
        ),
        title: g.name,
        subtitle: `Day ${g.currentDay} of ${g.plan!.totalDays} · ${g.members.filter((m) => m.doneToday).length}/${g.members.length} today`,
        right: done ? <CheckCircle2 size={18} color={primary} /> : <ChevronRight size={18} color={muted} />,
      };
    }),
    {
      key: "community",
      onPress: () => router.push("/(tabs)/community"),
      label: "Open IronSharp Community",
      left: (
        <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/10">
          <Globe size={18} color={primary} />
        </View>
      ),
      title: "IronSharp Community",
      subtitle: todayDevo
        ? `${todayDevo.passageReference} · ${communityCount} ${communityCount === 1 ? "response" : "responses"}`
        : "Check back soon",
      right:
        todayDevo && !communityResponded ? (
          <View className="rounded-full bg-primary/10 px-2 py-0.5">
            <Text className="font-sans-semibold text-[11px] uppercase tracking-wide text-primary">New</Text>
          </View>
        ) : communityResponded ? (
          <CheckCircle2 size={18} color={primary} />
        ) : (
          <ChevronRight size={18} color={muted} />
        ),
    },
  ];

  return (
    <Screen edges={["top"]}>
      <ScrollView
        contentContainerClassName="mx-auto w-full max-w-lg px-5 pb-10 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader eyebrow={dateLine} title={`${greeting}, ${firstName}`} right={<StreakFlame streak={streak} size={32} />} />

        {/* Today's reading: the one thing Home is for. */}
        <View className="mb-8 rounded-3xl bg-card p-6">
          <Text className="mb-4 text-xs font-sans-semibold uppercase tracking-wider text-muted-foreground">
            {hasReading
              ? active
                ? `Day ${active.currentDay} of ${active.totalDays} · ${active.planTitle}`
                : `Day ${groupReading!.currentDay} of ${groupReading!.plan!.totalDays} · ${groupReading!.name}`
              : "My time with God"}
          </Text>
          <Text className="mb-2 font-serif text-3xl font-bold leading-tight text-foreground">
            {active?.chapter ?? groupReading?.plan?.chapter ?? groupReading?.plan?.title ?? "Choose a plan"}
          </Text>
          <Text className="mb-6 font-serif-italic text-base leading-relaxed text-muted-foreground">
            {active?.theme ??
              (groupReading
                ? `Reading together · ${groupReading.members.filter((m) => m.doneToday).length} of ${groupReading.members.length} done today`
                : "Pick a book from the library to start your first reading.")}
          </Text>
          {hasReading && cardDone ? (
            <Pressable
              onPress={() => router.push(heroHref)}
              accessibilityRole="button"
              className="h-12 flex-row items-center justify-center gap-2 rounded-xl bg-primary/10 active:opacity-80"
            >
              <PopIn>
                <CheckCircle2 size={18} color={primary} />
              </PopIn>
              <Text className="font-sans-semibold text-base text-primary">Done for today</Text>
            </Pressable>
          ) : (
            <Button
              title={hasReading ? "Continue reading" : "Choose a plan"}
              leftIcon={<BookOpen size={18} color={primaryFg} />}
              onPress={() => router.push(heroHref)}
            />
          )}
        </View>

        <View className="overflow-hidden rounded-2xl bg-card">
          {rows.map((r, i) => (
            <Pressable
              key={r.key}
              onPress={r.onPress}
              accessibilityRole="button"
              accessibilityLabel={r.label}
              className="flex-row items-center gap-3 px-4 py-3.5 active:bg-card-deep"
            >
              {r.left}
              <View className="flex-1">
                <Text className="font-sans-semibold text-base text-foreground" numberOfLines={1}>
                  {r.title}
                </Text>
                <Text className="text-sm text-muted-foreground" numberOfLines={1}>
                  {r.subtitle}
                </Text>
              </View>
              {r.right}
              {i > 0 ? <View className="absolute left-[68px] right-0 top-0 h-px bg-border" /> : null}
            </Pressable>
          ))}
        </View>

        <Text className="mt-10 text-center font-serif-italic text-sm text-muted-foreground">
          As iron sharpens iron, so one person sharpens another.
        </Text>
        <Text className="mt-1 text-center text-xs text-muted-foreground">Proverbs 27:17</Text>
      </ScrollView>
    </Screen>
  );
}
