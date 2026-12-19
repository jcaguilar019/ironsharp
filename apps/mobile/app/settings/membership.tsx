import { ScrollView, Text, View } from "react-native";
import { Check, Sparkles } from "lucide-react-native";
import { Screen } from "@/components/Screen";
import { Header } from "@/components/Header";
import { useProfile } from "@/lib/queries";
import { useThemeColor } from "@/components/useThemeColor";
import { FREE_FEATURES, PRO_ACCENT, PRO_FEATURES, isPro } from "@/lib/tiers";

/**
 * Membership: IronSharp is free, and Pro is on the way. A tester who already
 * holds Pro sees it as their plan; everyone else sees Free as theirs and Pro
 * as "coming soon". There is nothing to buy yet, so there are no buttons.
 */
export default function MembershipScreen() {
  const profile = useProfile();
  const pro = isPro(profile.data);
  const primary = useThemeColor("primary");

  return (
    <Screen edges={["top", "bottom"]}>
      <Header title="Membership" subtitle={pro ? "You're on Pro" : "You're on Free"} />
      <ScrollView
        contentContainerClassName="mx-auto w-full max-w-lg gap-4 px-4 py-4 pb-12"
        showsVerticalScrollIndicator={false}
      >
        <PlanCard
          name="Free"
          note="Everything you need, always free"
          features={FREE_FEATURES}
          accent={primary}
          current={!pro}
        />
        <PlanCard
          name="Pro"
          note={pro ? "Thanks for testing Pro" : "Coming soon"}
          features={PRO_FEATURES}
          accent={PRO_ACCENT}
          current={pro}
          soon={!pro}
          includesFree
        />
        {!pro && (
          <Text className="px-4 text-center text-xs leading-5 text-muted-foreground">
            Pro isn't available to buy yet. Everything else in IronSharp is yours, free.
          </Text>
        )}
      </ScrollView>
    </Screen>
  );
}

function PlanCard({
  name,
  note,
  features,
  accent,
  current,
  soon,
  includesFree,
}: {
  name: string;
  note: string;
  features: string[];
  accent: string;
  current: boolean;
  soon?: boolean;
  includesFree?: boolean;
}) {
  const card = useThemeColor("card");
  const border = useThemeColor("border");
  const fg = useThemeColor("foreground");
  const muted = useThemeColor("muted-foreground");

  return (
    <View
      style={{
        backgroundColor: current ? accent + "14" : card,
        borderColor: current ? accent : border,
        borderWidth: current ? 2 : 1,
        borderRadius: 16,
        padding: 18,
        gap: 12,
      }}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          {name === "Pro" && <Sparkles size={18} color={accent} />}
          <Text className="font-serif text-xl font-bold" style={{ color: current ? accent : fg }}>
            {name}
          </Text>
        </View>
        {current ? (
          <Pill label="Your plan" bg={accent} fg="#fff" />
        ) : soon ? (
          <Pill label="Coming soon" bg={border} fg={muted} />
        ) : null}
      </View>
      <Text className="-mt-2 text-sm text-muted-foreground">{note}</Text>

      <View style={{ gap: 8 }}>
        {includesFree && (
          <Text className="text-sm" style={{ color: muted }}>
            Everything in Free, plus:
          </Text>
        )}
        {features.map((f) => (
          <View key={f} className="flex-row items-start gap-2">
            <View
              style={{
                width: 18,
                height: 18,
                borderRadius: 9,
                backgroundColor: current ? accent : accent + "55",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 1,
              }}
            >
              <Check size={11} color="#fff" strokeWidth={3} />
            </View>
            <Text className="flex-1 text-sm leading-5" style={{ color: current || !soon ? fg : muted }}>
              {f}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function Pill({ label, bg, fg }: { label: string; bg: string; fg: string }) {
  return (
    <View style={{ backgroundColor: bg, borderRadius: 99, paddingHorizontal: 9, paddingVertical: 3 }}>
      <Text className="text-[10px] font-sans-semibold uppercase tracking-wider" style={{ color: fg }}>
        {label}
      </Text>
    </View>
  );
}
