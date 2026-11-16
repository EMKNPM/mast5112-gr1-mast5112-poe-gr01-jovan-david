import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../../theme';

interface ChipProps {
  label: string;
  active?: boolean;
  count?: number;
  onPress: () => void;
  accessibilityLabel?: string;
  testID?: string;
}

/** Selectable filter chip with an optional result count. */
export function Chip({
  label,
  active = false,
  count,
  onPress,
  accessibilityLabel,
  testID,
}: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={accessibilityLabel ?? label}
      testID={testID}
      style={({ pressed }) => [
        styles.chip,
        active ? styles.active : null,
        pressed ? styles.pressed : null,
      ]}
    >
      <Text style={[styles.label, active ? styles.activeLabel : null]}>{label}</Text>
      {typeof count === 'number' ? (
        <View style={[styles.count, active ? styles.activeCount : null]}>
          <Text style={[styles.countLabel, active ? styles.activeCountLabel : null]}>
            {count}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  active: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    ...typography.caption,
    color: colors.inkSoft,
    fontWeight: '600',
  },
  activeLabel: {
    color: colors.white,
  },
  count: {
    minWidth: 20,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
  },
  activeCount: {
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  countLabel: {
    ...typography.caption,
    fontSize: 11,
    color: colors.muted,
    fontWeight: '700',
  },
  activeCountLabel: {
    color: colors.white,
  },
});
