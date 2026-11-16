import { StyleSheet, Text, View } from 'react-native';

import { Badge } from '../ui/Badge';
import { colors, spacing, typography } from '../../theme';

interface CourseSectionHeaderProps {
  title: string;
  description: string;
  count: number;
  accent: string;
}

/** Sticky-looking heading that introduces each course in the menu list. */
export function CourseSectionHeader({
  title,
  description,
  count,
  accent,
}: CourseSectionHeaderProps) {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.accentBar, { backgroundColor: accent }]} />
      <View style={styles.textBlock}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <Badge label={`${count}`} tone="neutral" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  accentBar: {
    width: 4,
    alignSelf: 'stretch',
    borderRadius: 2,
    minHeight: 30,
  },
  textBlock: {
    flex: 1,
  },
  title: {
    ...typography.subtitle,
    color: colors.ink,
  },
  description: {
    ...typography.caption,
    color: colors.muted,
  },
});
