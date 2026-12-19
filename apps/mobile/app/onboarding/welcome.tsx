import { Alert, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Screen } from "@/components/Screen";
import { Button } from "@/components/Button";
import { ApiClient } from "@/lib/api";
import { useOnboarding } from "./_layout";

export default function OnboardingWelcome() {
  const router = useRouter();
  const qc = useQueryClient();
  const { displayName, survey } = useOnboarding();

  const finish = useMutation({
    mutationFn: async () => {
      const result = await ApiClient.updateProfile({
        displayName: displayName || undefined,
        surveyName: displayName || undefined,
        surveyAgeRange: survey.ageRange ?? undefined,
        surveyGender: survey.gender ?? undefined,
        surveyState: survey.state.trim() || undefined,
        surveyCity: survey.city.trim() || undefined,
        surveyEducation: survey.education ?? undefined,
        surveyHasChurch: survey.hasChurch ?? undefined,
        surveyChurchName: survey.churchName.trim() || undefined,
        surveyDevotionalRating: survey.devotionalRating ?? undefined,
        surveyFaithJourney: survey.faithJourney ?? undefined,
        surveyGoals: survey.goals.length ? survey.goals : undefined,
        surveyRelationshipStatus: survey.relationshipStatus ?? undefined,
        surveyHasKids: survey.hasKids ?? undefined,
        surveyCompleted: true,
      });
      return result;
    },
    onSuccess: (data) => {
      // Write the updated profile directly into the cache so the tabs guard
      // sees surveyCompletedAt immediately — no refetch race condition.
      qc.setQueryData(["profile"], data.profile);
      qc.invalidateQueries({ queryKey: ["progress"] });
    },
    onError: (err: Error) => {
      Alert.alert(
        "Couldn't finish setup",
        err.message || "Please check your connection and try again."
      );
    },
  });

  const navigate = () => router.replace("/(tabs)/home");

  const handleLetsGo = () => finish.mutate(undefined, { onSuccess: navigate });

  return (
    <Screen edges={["top", "bottom"]}>
      <ScrollView
        contentContainerClassName="flex-grow items-center justify-center px-8 py-12"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <Text className="font-serif text-5xl font-bold text-foreground">
          Iron<Text className="text-primary">Sharp</Text>
        </Text>

        {/* Verse card */}
        <View className="mt-10 w-full rounded-2xl bg-card border border-border px-6 py-6">
          <Text className="font-serif text-base italic leading-relaxed text-foreground text-center">
            "As iron sharpens iron, so one person sharpens another."
          </Text>
          <Text className="mt-3 text-center text-sm font-sans-medium text-muted-foreground">
            — Proverbs 27:17
          </Text>
        </View>

        {/* Welcome message */}
        <Text className="mt-8 text-center text-base text-muted-foreground leading-relaxed">
          Welcome to the IronSharp community.{"\n"}Let's get started.
        </Text>

        {/* Let's Go */}
        <View className="mt-10 w-full">
          <Button
            title="Let's Go"
            loading={finish.isPending}
            onPress={handleLetsGo}
          />
        </View>
      </ScrollView>

    </Screen>
  );
}
