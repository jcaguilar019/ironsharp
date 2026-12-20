import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import {
  Archive,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  HeartHandshake,
  Link,
  MoreVertical,
  Plus,
  Sun,
  Users,
  X,
} from "lucide-react-native";
import { CountBadge, ListRow, ListSection, RowIcon } from "@/components/List";
import { Screen } from "@/components/Screen";
import { ScreenHeader } from "@/components/ScreenHeader";
import { ErrorState } from "@/components/ErrorState";
import { useThemeColor } from "@/components/useThemeColor";
import { Button } from "@/components/Button";
import { BottomSheet } from "@/components/BottomSheet";
import { DiscipleChip } from "@/components/DiscipleChip";
import { useToast } from "@/components/Toast";
import { Avatar } from "@/components/Avatar";
import { useGroups, useDiscipleships, useActiveDevotional } from "@/lib/queries";
import {
  ApiClient,
  ApiError,
  type DiscipleshipRelationship,
} from "@/lib/api";


// ─── Section helpers (ported from the former Devotionals tab) ─────────────────

// ─── Shared sub-components ────────────────────────────────────────────────────

// Bottom-sheet modal shared by the edit / join flows. Lifts above the
// keyboard (so inputs aren't hidden), and tapping the dimmed backdrop closes it
// while taps inside the sheet are absorbed by the inner Pressable.
// ─── Discipleship (one-on-one) ────────────────────────────────────────────────

// One-time privacy notice the disciple must accept before the relationship goes
// active and the discipler can see their responses.
function PrivacyNoticeModal({
  visible,
  disciplerName,
  busy,
  onAccept,
  onDecline,
}: {
  visible: boolean;
  disciplerName: string;
  busy: boolean;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const fg = useThemeColor("foreground");
  const muted = useThemeColor("muted-foreground");
  const primary = useThemeColor("primary");
  return (
    <BottomSheet visible={visible} onClose={onDecline}>
      <Text style={{ fontFamily: "PlayfairDisplay_700Bold", fontSize: 22, color: fg, marginBottom: 12 }}>
        A discipleship invite
      </Text>
          <Text style={{ fontFamily: "DMSans_400Regular", fontSize: 15, color: fg, lineHeight: 22, marginBottom: 12 }}>
            {disciplerName} would like to walk with you as your discipler.
          </Text>
          <Text style={{ fontFamily: "DMSans_400Regular", fontSize: 14, color: muted, lineHeight: 21, marginBottom: 24 }}>
            If you accept, they'll be able to see your devotional responses for this
            group as you submit them — except any field you mark private, which stays
            private. They may also send you a daily question and write to you in a
            private mailbox. You can decline now, and either of you can end this later.
          </Text>
          <Pressable
            onPress={onAccept}
            disabled={busy}
            style={{ opacity: busy ? 0.5 : 1, backgroundColor: primary, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center", marginBottom: 10 }}
          >
            <Text style={{ color: "#fff", fontFamily: "DMSans_700Bold", fontSize: 15 }}>
              {busy ? "Accepting…" : "Accept"}
            </Text>
          </Pressable>
          <Pressable
            onPress={onDecline}
            disabled={busy}
            style={{ height: 44, alignItems: "center", justifyContent: "center" }}
          >
            <Text style={{ color: muted, fontFamily: "DMSans_500Medium", fontSize: 14 }}>Decline</Text>
          </Pressable>
    </BottomSheet>
  );
}

// Top-level discipleship hub: lists every relationship (pending + active) with
// its entry points, so active discipleships aren't buried inside an expanded
// group card. Accepting or declining an invite happens right here too.
function DiscipleshipHub({
  relationships,
  onStartOneOnOne,
  accent,
}: {
  relationships: DiscipleshipRelationship[];
  onStartOneOnOne: () => void;
  accent: string;
}) {
  const qc = useQueryClient();
  const router = useRouter();
  const [reviewRel, setReviewRel] = useState<DiscipleshipRelationship | null>(null);
  const [busy, setBusy] = useState(false);

  // "ended" relationships shouldn't clutter the hub.
  const live = relationships.filter((r) => r.status !== "ended");

  const refresh = () =>
    Promise.all([
      qc.invalidateQueries({ queryKey: ["discipleship"] }),
      qc.invalidateQueries({ queryKey: ["groups"] }),
    ]);

  const handleAccept = async () => {
    if (!reviewRel) return;
    setBusy(true);
    try {
      await ApiClient.acceptDiscipleship(reviewRel.id);
      await refresh();
      setReviewRel(null);
    } catch (err) {
      Alert.alert("Couldn't accept", err instanceof ApiError ? err.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleDecline = async () => {
    if (!reviewRel) return;
    setBusy(true);
    try {
      await ApiClient.declineDiscipleship(reviewRel.id);
      await refresh();
      setReviewRel(null);
    } catch (err) {
      Alert.alert("Couldn't decline", err instanceof ApiError ? err.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  };

  // Discipler cancels a pending invite they sent.
  const handleCancelInvite = (rel: DiscipleshipRelationship) => {
    Alert.alert("Cancel invite", `Cancel your discipleship invite to ${rel.counterpart.displayName}?`, [
      { text: "Keep", style: "cancel" },
      {
        text: "Cancel invite",
        style: "destructive",
        onPress: async () => {
          try {
            await ApiClient.declineDiscipleship(rel.id);
            await refresh();
          } catch (err) {
            Alert.alert("Couldn't cancel", err instanceof ApiError ? err.message : "Please try again.");
          }
        },
      },
    ]);
  };

  return (
    <View>
      {live.length === 0 ? (
        <ListSection
          title="Discipleship"
          footer="Walk with one person: see each other's responses, send a daily question, and message privately."
        >
          <ListRow left={<RowIcon icon={HeartHandshake} />} title="Start a one-on-one" tint onPress={onStartOneOnOne} />
        </ListSection>
      ) : (
        <ListSection title="Discipleship">
          {live.map((rel) => {
            const isDiscipler = rel.role === "discipler";
            const avatar = <Avatar name={rel.counterpart.displayName} url={rel.counterpart.avatarUrl} accent={accent} />;
            // Pending: not yet a live relationship. Review/accept, or wait.
            if (rel.status === "pending") {
              return (
                <ListRow
                  key={rel.id}
                  left={avatar}
                  title={rel.counterpart.displayName}
                  subtitle={isDiscipler ? "Invite pending" : "Invited you to disciple"}
                  right={
                    isDiscipler ? (
                      <Pressable
                        onPress={() => handleCancelInvite(rel)}
                        hitSlop={8}
                        accessibilityRole="button"
                        accessibilityLabel="Cancel invite"
                        className="p-1.5"
                      >
                        <Text className="text-sm font-sans-medium text-muted-foreground">Cancel</Text>
                      </Pressable>
                    ) : (
                      <DiscipleChip icon={HeartHandshake} label="Review" color={accent} onPress={() => setReviewRel(rel)} />
                    )
                  }
                />
              );
            }
            return (
              <ListRow
                key={rel.id}
                onPress={() => router.push(`/discipleship/${rel.id}`)}
                accessibilityLabel={`Open discipleship with ${rel.counterpart.displayName}`}
                left={avatar}
                title={rel.counterpart.displayName}
                subtitle={isDiscipler ? "You're discipling them" : "Your discipler"}
                right={rel.unreadCount > 0 ? <CountBadge count={rel.unreadCount} /> : undefined}
              />
            );
          })}
        </ListSection>
      )}

      <PrivacyNoticeModal
        visible={!!reviewRel}
        disciplerName={reviewRel?.counterpart.displayName ?? "Someone"}
        busy={busy}
        onAccept={handleAccept}
        onDecline={handleDecline}
      />
    </View>
  );
}

// ─── Main screen ──────────────────────────────────────────────────────────────

export default function GroupsScreen() {
  const groups = useGroups();
  const discipleships = useDiscipleships();
  const { data: activeDevo } = useActiveDevotional();
  const qc = useQueryClient();
  const router = useRouter();
  const toast = useToast();
  const primary = useThemeColor("primary");
  const muted = useThemeColor("muted-foreground");
  const border = useThemeColor("border");
  const card = useThemeColor("card");
  const fg = useThemeColor("foreground");

  const [refreshing, setRefreshing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      qc.invalidateQueries({ queryKey: ["progress", "active"] }),
      qc.invalidateQueries({ queryKey: ["groups"] }),
    ]);
    setRefreshing(false);
  };

  // Join by code
  const [showJoin, setShowJoin] = useState(false);
  const [joinCode, setJoinCode] = useState("");
  const [joining, setJoining] = useState(false);

  // Entry point for starting discipleship from the hub: opens the unified
  // create flow pre-set to a one-on-one group.
  const startOneOnOne = () => router.push("/plans/new?type=one-on-one");

  const handleJoin = async () => {
    if (!joinCode.trim()) return;
    setJoining(true);
    try {
      const { group } = await ApiClient.joinGroupByCode(joinCode.trim());
      await qc.invalidateQueries({ queryKey: ["groups"] });
      setShowJoin(false);
      setJoinCode("");
      toast.show(`Joined ${group.name}`);
    } catch (err) {
      Alert.alert(
        "Could not join",
        err instanceof ApiError && err.status === 404
          ? "That code doesn't match any group. Double-check and try again."
          : err instanceof ApiError && err.status === 409
            ? "You're already in this group."
            : "Something went wrong. Please try again."
      );
    } finally {
      setJoining(false);
    }
  };

  const groupList = groups.data ?? [];

  return (
    <Screen edges={["top"]}>
        <ScrollView
          ref={scrollRef}
          contentContainerClassName="mx-auto w-full max-w-lg px-5 pb-10 pt-6"
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={primary} />
          }
        >
          <ScreenHeader
            eyebrow="Read together"
            title="Plans"
            right={
              <Pressable
                onPress={() => setMenuOpen(true)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="More options"
                className="h-9 w-9 items-center justify-center rounded-full active:bg-muted/40"
              >
                <MoreVertical size={22} color={fg} />
              </Pressable>
            }
          />

          <ListSection title="My plan">
            {activeDevo ? (
              <ListRow
                key="active"
                onPress={() => router.push(`/devotional/${activeDevo.planId}`)}
                accessibilityLabel={`Continue ${activeDevo.planTitle}`}
                left={<RowIcon icon={Sun} />}
                title={activeDevo.planTitle}
                subtitle={`Day ${activeDevo.currentDay} of ${activeDevo.totalDays}${activeDevo.doneToday ? " · Done for today" : ""}`}
                right={activeDevo.doneToday ? <CheckCircle2 size={18} color={primary} /> : undefined}
              />
            ) : null}
            <ListRow
              key="library"
              onPress={() => router.push("/plans")}
              left={<RowIcon icon={BookOpen} />}
              title={activeDevo ? "Browse the library" : "Start a personal plan"}
              subtitle={activeDevo ? undefined : "Pick any book from the library"}
              tint={!activeDevo}
            />
          </ListSection>

          <DiscipleshipHub
            relationships={discipleships.data ?? []}
            onStartOneOnOne={startOneOnOne}
            accent={primary}
          />

          {groups.isLoading ? (
            <ActivityIndicator color={primary} />
          ) : groups.isError ? (
            <ErrorState
              message="We couldn't load your groups. Check your connection and try again."
              onRetry={() => groups.refetch()}
            />
          ) : (
            <ListSection
              title="Groups"
              footer={groupList.length === 0 ? "Walk through the Word with others: start a group or join one with a code." : undefined}
            >
              {groupList.map((group) => {
                const doneCount = group.members.filter((m) => m.doneToday).length;
                return (
                  <ListRow
                    key={group.id}
                    onPress={() => router.push(`/groups/${group.id}`)}
                    accessibilityLabel={`Open ${group.name}`}
                    left={<RowIcon icon={Users} />}
                    title={group.name}
                    subtitle={
                      group.plan
                        ? `Day ${group.currentDay} of ${group.plan.totalDays} · ${doneCount}/${group.members.length} today`
                        : "No plan yet"
                    }
                  />
                );
              })}
              <ListRow key="new" left={<RowIcon icon={Plus} />} title="New group" tint onPress={() => router.push("/plans/new")} right={null} />
              <ListRow key="join" left={<RowIcon icon={Link} />} title="Join with code" tint onPress={() => setShowJoin(true)} right={null} />
            </ListSection>
          )}
        </ScrollView>

      {/* ── Join by code sheet ─────────────────────────────────────────────── */}
      <BottomSheet visible={showJoin} onClose={() => !joining && setShowJoin(false)}>
            <View className="mb-5 flex-row items-center justify-between">
              <Text className="font-serif text-xl font-bold text-foreground">Join a Group</Text>
              <Pressable
                onPress={() => setShowJoin(false)}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel="Close"
              >
                <X size={20} color={muted} />
              </Pressable>
            </View>

            <Text style={{ fontFamily: "DMSans_400Regular", fontSize: 14, color: muted, marginBottom: 16 }}>
              Enter the invite code shared with you.
            </Text>

            <TextInput
              value={joinCode}
              onChangeText={(t) => setJoinCode(t.toUpperCase())}
              placeholder="e.g. AB12CD"
              placeholderTextColor={muted}
              autoCapitalize="characters"
              style={{
                borderWidth: 1, borderColor: border, borderRadius: 10,
                padding: 14, color: fg, backgroundColor: card,
                marginBottom: 20, fontSize: 22, fontFamily: "DMSans_700Bold",
                // Space out the typed code for readability, but keep the empty
                // placeholder at normal spacing (letterSpacing also spreads the
                // placeholder, which made "e.g. AB12CD" look broken).
                letterSpacing: joinCode ? 4 : 0, textAlign: "center",
              }}
            />

            <Button
              title="Join Group"
              onPress={handleJoin}
              disabled={!joinCode.trim()}
              loading={joining}
            />
      </BottomSheet>

      {/* ── Overflow (⋮) menu ──────────────────────────────────────────────── */}
      <BottomSheet visible={menuOpen} onClose={() => setMenuOpen(false)}>
        <View className="mb-2 flex-row items-center justify-between">
          <Text className="font-serif text-xl font-bold text-foreground">Menu</Text>
          <Pressable
            onPress={() => setMenuOpen(false)}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <X size={20} color={muted} />
          </Pressable>
        </View>
        <Pressable
          onPress={() => {
            setMenuOpen(false);
            router.push("/plans/past-groups");
          }}
          className="flex-row items-center gap-3 rounded-xl px-1 py-4 active:bg-muted/40"
        >
          <Archive size={20} color={primary} />
          <Text className="flex-1 text-base text-foreground">Past groups</Text>
          <ChevronRight size={18} color={muted} />
        </Pressable>
        <Pressable
          onPress={() => {
            setMenuOpen(false);
            router.push("/plans/completed");
          }}
          className="flex-row items-center gap-3 rounded-xl px-1 py-4 active:bg-muted/40"
        >
          <CheckCircle2 size={20} color={primary} />
          <Text className="flex-1 text-base text-foreground">Completed plans</Text>
          <ChevronRight size={18} color={muted} />
        </Pressable>
      </BottomSheet>
    </Screen>
  );
}
