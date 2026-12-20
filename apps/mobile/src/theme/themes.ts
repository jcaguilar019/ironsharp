export type ThemeName = "steel-grey" | "charcoal" | "sage" | "blush";

export type ThemeMeta = {
  id: ThemeName;
  name: string;
  vibe: string;
  // Swatch colors used by the theme picker preview.
  swatch: { bg: string; card: string; accent: string; text: string };
};

// Display metadata (mirrors the original ThemeContext list).
export const THEME_LIST: ThemeMeta[] = [
  {
    id: "sage",
    name: "Sage",
    vibe: "Soft green & warm cream",
    swatch: { bg: "#F0F4EE", card: "#DDE8DC", accent: "#396F42", text: "#3A4A3C" },
  },
  {
    id: "steel-grey",
    name: "Steel Grey",
    vibe: "Cool grey & steel blue",
    swatch: { bg: "#E9ECF1", card: "#D8DCE4", accent: "#466381", text: "#2C3649" },
  },
  {
    id: "charcoal",
    name: "Charcoal",
    vibe: "Deep charcoal & silver",
    swatch: { bg: "#27292D", card: "#343639", accent: "#9EB0BB", text: "#E2E7EB" },
  },
  {
    id: "blush",
    name: "Blush",
    vibe: "Soft pink & warm beige",
    swatch: { bg: "#F7F0E6", card: "#EDE3D4", accent: "#B82E57", text: "#5C4A3A" },
  },
];

// HSL triples ("H S% L%") for every CSS variable, per theme. These match the
// original web app's index.css exactly so the look is identical.
export const THEME_VARS: Record<ThemeName, Record<string, string>> = {
  sage: {
    "--background": "110 14% 95%",
    "--foreground": "130 12% 26%",
    "--card": "120 14% 87%",
    "--card-foreground": "130 12% 26%",
    "--card-deep": "120 12% 81%",
    "--popover": "110 14% 95%",
    "--popover-foreground": "130 12% 26%",
    "--primary": "130 32% 33%",
    "--primary-foreground": "0 0% 99%",
    "--secondary": "130 18% 72%",
    "--secondary-foreground": "130 12% 26%",
    "--muted": "120 12% 81%",
    "--muted-foreground": "140 10% 37%",
    "--accent": "130 32% 33%",
    "--accent-foreground": "110 14% 95%",
    "--destructive": "0 60% 50%",
    "--destructive-foreground": "110 14% 95%",
    "--border": "120 10% 76%",
    "--input": "120 10% 76%",
    "--ring": "130 32% 33%",
  },
  "steel-grey": {
    "--background": "214 14% 93%",
    "--foreground": "212 22% 22%",
    "--card": "214 14% 87%",
    "--card-foreground": "212 22% 22%",
    "--card-deep": "214 14% 81%",
    "--popover": "214 14% 93%",
    "--popover-foreground": "212 22% 22%",
    "--primary": "210 30% 39%",
    "--primary-foreground": "0 0% 99%",
    "--secondary": "210 14% 68%",
    "--secondary-foreground": "212 22% 22%",
    "--muted": "214 14% 81%",
    "--muted-foreground": "212 14% 39%",
    "--accent": "210 30% 39%",
    "--accent-foreground": "214 14% 93%",
    "--destructive": "0 60% 50%",
    "--destructive-foreground": "214 14% 93%",
    "--border": "214 12% 76%",
    "--input": "214 12% 76%",
    "--ring": "210 30% 39%",
  },
  charcoal: {
    "--background": "210 6% 17%",
    "--foreground": "204 10% 90%",
    "--card": "210 6% 22%",
    "--card-foreground": "204 10% 90%",
    "--card-deep": "210 6% 13%",
    "--popover": "210 6% 17%",
    "--popover-foreground": "204 10% 90%",
    "--primary": "204 14% 68%",
    "--primary-foreground": "210 6% 17%",
    "--secondary": "204 10% 58%",
    "--secondary-foreground": "204 10% 90%",
    "--muted": "210 6% 13%",
    "--muted-foreground": "210 10% 64%",
    "--accent": "204 14% 68%",
    "--accent-foreground": "210 6% 17%",
    "--destructive": "0 60% 50%",
    "--destructive-foreground": "204 10% 90%",
    "--border": "210 6% 26%",
    "--input": "210 6% 26%",
    "--ring": "204 14% 68%",
  },
  blush: {
    "--background": "34 42% 93%",
    "--foreground": "22 22% 29%",
    "--card": "30 30% 88%",
    "--card-foreground": "22 22% 29%",
    "--card-deep": "30 26% 82%",
    "--popover": "34 42% 93%",
    "--popover-foreground": "22 22% 29%",
    "--primary": "342 60% 45%",
    "--primary-foreground": "0 0% 99%",
    "--secondary": "342 40% 80%",
    "--secondary-foreground": "22 22% 29%",
    "--muted": "30 26% 82%",
    "--muted-foreground": "27 25% 38%",
    "--accent": "342 60% 45%",
    "--accent-foreground": "34 42% 93%",
    "--destructive": "0 60% 50%",
    "--destructive-foreground": "34 42% 93%",
    "--border": "30 20% 78%",
    "--input": "30 20% 78%",
    "--ring": "342 60% 45%",
  },
};

// Convenience: a plain hsl() string for a token (for places that need a raw
// color value, e.g. tab bar icons, status bar, native props).
export function hsl(themeName: ThemeName, token: string): string {
  const vars = THEME_VARS[themeName] ?? THEME_VARS[DEFAULT_THEME];
  const triple = vars[`--${token}`];
  return triple ? `hsl(${triple})` : "#000";
}

/**
 * Apply an alpha (0–1) to a resolved color string. Handles this project's
 * `hsl(H S% L%)` theme strings (→ `hsla(... / a)`) and `#RRGGBB` hex
 * (→ `#RRGGBBAA`).
 *
 * Use this instead of concatenating a hex-alpha onto a color: `someColor + "15"`
 * is only valid when `someColor` is 6-digit hex. For an `hsl(...)` string (which
 * is what `useThemeColor` returns), React Native matches the `hsl(...)` and
 * ignores the trailing digits, rendering the color FULLY OPAQUE.
 */
export function withAlpha(color: string, alpha: number): string {
  const m = color.match(/^hsl\((.+)\)$/);
  if (m) return `hsla(${m[1]} / ${alpha})`;
  if (/^#[0-9a-fA-F]{6}$/.test(color)) {
    const a = Math.round(Math.max(0, Math.min(1, alpha)) * 255)
      .toString(16)
      .padStart(2, "0");
    return color + a;
  }
  return color;
}

// Whether a theme has a dark background — drives status-bar icon contrast so
// the status bar follows the in-app theme rather than the OS appearance.
export function isDarkTheme(themeName: ThemeName): boolean {
  const bg = THEME_VARS[themeName]?.["--background"] ?? "";
  const lightness = parseFloat(bg.split(/\s+/)[2] ?? "100"); // "H S% L%" → L
  return Number.isFinite(lightness) && lightness < 50;
}

/** Used before the saved choice loads, and as Automatic's light mode. */
export const DEFAULT_THEME: ThemeName = "steel-grey";
/** Automatic follows the phone: these are its light and dark looks. */
export const AUTO_LIGHT: ThemeName = "steel-grey";
export const AUTO_DARK: ThemeName = "charcoal";
