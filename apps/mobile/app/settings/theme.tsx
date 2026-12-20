import { Pressable, ScrollView, Text, View } from "react-native";
import { Check, SunMoon } from "lucide-react-native";
import { Screen } from "@/components/Screen";
import { Header } from "@/components/Header";
import { ListSection } from "@/components/List";
import { useThemeColor } from "@/components/useThemeColor";
import { useTheme, type ThemePreference } from "@/theme/ThemeProvider";
import { AUTO_DARK, AUTO_LIGHT, THEME_LIST, type ThemeMeta } from "@/theme/themes";

/** One choice in the list: a small preview, a name and a line, and a check. */
function Option({
  selected,
  onPress,
  preview,
  name,
  vibe,
}: {
  selected: boolean;
  onPress: () => void;
  preview: React.ReactNode;
  name: string;
  vibe: string;
}) {
  const primary = useThemeColor("primary");
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={name}
      className="min-h-[60px] flex-row items-center gap-3 px-4 py-3 active:bg-card-deep"
    >
      {preview}
      <View className="flex-1">
        <Text className="font-sans-semibold text-base text-foreground">{name}</Text>
        <Text className="text-sm text-muted-foreground">{vibe}</Text>
      </View>
      {selected ? <Check size={20} color={primary} strokeWidth={2.5} /> : null}
    </Pressable>
  );
}

/** Background with an accent dot: enough to recognize a theme at a glance. */
function Swatch({ t }: { t: ThemeMeta }) {
  return (
    <View
      className="h-10 w-10 items-center justify-center rounded-full border border-border"
      style={{ backgroundColor: t.swatch.bg }}
    >
      <View className="h-4 w-4 rounded-full" style={{ backgroundColor: t.swatch.accent }} />
    </View>
  );
}

export default function ThemePicker() {
  const { preference, setTheme } = useTheme();
  const primary = useThemeColor("primary");
  const pick = (p: ThemePreference) => setTheme(p);
  const nameOf = (id: string) => THEME_LIST.find((t) => t.id === id)?.name ?? id;

  return (
    <Screen edges={["top", "bottom"]}>
      <Header title="Appearance" />
      <ScrollView
        contentContainerClassName="mx-auto w-full max-w-lg px-5 py-4"
        showsVerticalScrollIndicator={false}
      >
        <ListSection footer={`Follows your phone's light and dark mode: ${nameOf(AUTO_LIGHT)} by day, ${nameOf(AUTO_DARK)} at night.`}>
          <Option
            selected={preference === "system"}
            onPress={() => pick("system")}
            preview={
              <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <SunMoon size={20} color={primary} />
              </View>
            }
            name="Automatic"
            vibe="Match my phone"
          />
        </ListSection>

        <ListSection title="Always use">
          {THEME_LIST.map((t) => (
            <Option
              key={t.id}
              selected={preference === t.id}
              onPress={() => pick(t.id)}
              preview={<Swatch t={t} />}
              name={t.name}
              vibe={t.vibe}
            />
          ))}
        </ListSection>
      </ScrollView>
    </Screen>
  );
}
