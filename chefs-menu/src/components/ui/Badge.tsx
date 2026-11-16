import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius, spacing, typography } from '../../theme';

export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'starter' | 'main' | 'dessert';

interface BadgeProps {
  label: string;
  tone?: BadgeTone;
  /** Shows a coloured dot before the label. */
  dot?: boolean;
  style?: StyleProp<ViewStyle>;
}

const toneStyles: Record<BadgeTone, { background: string; text: string }> = {
  neutral: { background: colors.surfaceMuted, text: colors.inkSoft },
  success: { background: colors.successSoft, text: colors.success },
  warning: { background: colors.warningSoft, text: colors.warning },
  danger: { background: colors.dangerSoft, text: colors.danger },
  starter: { background: '#E5F0EA', text: '#3F6B59' },
  main: { background: colors.primarySoft, text: colors.primaryDark },
  dessert: { background: '#F6E4EC', text: '#8C5070' },
};

/** Small pill for courses, availability and counts. */
export function Badge({ label, tone = 'neutral', dot = false, style }: BadgeProps) {
  const palette = toneStyles[tone];

  return (
    <View style={[styles.badge, { backgroundColor: palette.background }, style]}>
      {dot ? <View style={[styles.dot, { backgroundColor: palette.text }]} /> : null}
      <Text style={[styles.label, { color: palette.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    ...typography.caption,
    fontWeight: '600',
  },
});
