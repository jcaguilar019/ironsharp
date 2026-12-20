import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useColorScheme, View } from "react-native";
import { vars } from "nativewind";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AUTO_DARK, AUTO_LIGHT, DEFAULT_THEME, THEME_VARS, type ThemeName } from "./themes";

const STORAGE_KEY = "ironsharp-theme";

/** What the person chose: one of the themes, or "system" to follow the phone. */
export type ThemePreference = ThemeName | "system";

type ThemeContextType = {
  /** The theme actually on screen (Automatic already resolved). */
  theme: ThemeName;
  preference: ThemePreference;
  setTheme: (t: ThemePreference) => void;
  ready: boolean;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: DEFAULT_THEME,
  preference: "system",
  setTheme: () => {},
  ready: false,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Automatic is the default. A saved theme that no longer exists (eight were
  // retired 2026-12-19) also falls back to it.
  const [preference, setPreference] = useState<ThemePreference>("system");
  const [ready, setReady] = useState(false);
  const scheme = useColorScheme();

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (saved && saved in THEME_VARS) setPreference(saved as ThemeName);
      })
      .finally(() => setReady(true));
  }, []);

  const setTheme = (t: ThemePreference) => {
    setPreference(t);
    void AsyncStorage.setItem(STORAGE_KEY, t);
  };

  const picked: ThemeName =
    preference === "system" ? (scheme === "dark" ? AUTO_DARK : AUTO_LIGHT) : preference;
  // Never hand the styling layer a theme that doesn't exist.
  const theme: ThemeName = picked in THEME_VARS ? picked : DEFAULT_THEME;

  return (
    <ThemeContext.Provider value={{ theme, preference, setTheme, ready }}>
      {/* Injecting the active theme's CSS variables here makes every
          `bg-background`, `text-primary`, etc. below resolve correctly. */}
      <View style={vars(THEME_VARS[theme])} className="flex-1 bg-background">
        {children}
      </View>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
