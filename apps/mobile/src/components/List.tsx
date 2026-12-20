import { Children, Fragment, isValidElement, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { ChevronRight, type LucideIcon } from "lucide-react-native";
import { useThemeColor } from "@/components/useThemeColor";

/**
 * Grouped list, iOS Settings style: an optional small label, then one rounded
 * card whose rows are split by hairlines. Use it instead of stacking separate
 * bordered boxes, so every screen shares the same rows, spacing and dividers.
 */
export function ListSection({
  title,
  footer,
  children,
  className = "",
}: {
  title?: string;
  /** Small muted note under the card. */
  footer?: string;
  children: ReactNode;
  className?: string;
}) {
  const rows = Children.toArray(children).filter(isValidElement);
  return (
    <View className={`mb-8 ${className}`}>
      {title ? (
        <Text className="mb-2 px-1 text-xs font-sans-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </Text>
      ) : null}
      <View className="overflow-hidden rounded-2xl bg-card">
        {rows.map((row, i) => (
          <Fragment key={row.key ?? i}>
            {i > 0 ? <View className="ml-[68px] h-px bg-border" /> : null}
            {row}
          </Fragment>
        ))}
      </View>
      {footer ? <Text className="mt-2 px-1 text-xs leading-relaxed text-muted-foreground">{footer}</Text> : null}
    </View>
  );
}

/** Round tinted icon used at the start of a row. */
export function RowIcon({ icon: Icon }: { icon: LucideIcon }) {
  const primary = useThemeColor("primary");
  return (
    <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/10">
      <Icon size={18} color={primary} />
    </View>
  );
}

/** Small filled count, e.g. unread messages. */
export function CountBadge({ count }: { count: number }) {
  return (
    <View className="h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5">
      <Text className="font-sans-bold text-[11px] text-primary-foreground">{count}</Text>
    </View>
  );
}

export function ListRow({
  left,
  title,
  subtitle,
  right,
  onPress,
  accessibilityLabel,
  tint = false,
}: {
  left?: ReactNode;
  title: string;
  subtitle?: string;
  /** Defaults to a chevron when the row is tappable. Pass null for nothing. */
  right?: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
  /** Action rows ("New group") read in the accent color. */
  tint?: boolean;
}) {
  const muted = useThemeColor("muted-foreground");
  const trailing = right === undefined ? (onPress ? <ChevronRight size={18} color={muted} /> : null) : right;
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={accessibilityLabel ?? title}
      className="min-h-[56px] flex-row items-center gap-3 px-4 py-3 active:bg-card-deep"
    >
      {left}
      <View className="flex-1">
        <Text
          className={`font-sans-semibold text-base ${tint ? "text-primary" : "text-foreground"}`}
          numberOfLines={1}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text className="text-sm text-muted-foreground" numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {trailing}
    </Pressable>
  );
}
