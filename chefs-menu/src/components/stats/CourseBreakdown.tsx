import { StyleSheet, Text, View } from 'react-native';

import { formatCurrency, pluralise } from '../../utils/format';
import { colors, courseTheme, spacing, typography } from '../../theme';
import type { CourseStats } from '../../utils/statistics';

interface CourseBreakdownProps {
  courses: CourseStats[];
}

/** Per-course totals with a proportion bar for each course. */
export function CourseBreakdown({ courses }: CourseBreakdownProps) {
  return (
    <View style={styles.wrapper}>
      {courses.map((entry) => {
        const theme = courseTheme[entry.course];
        const share = Math.round(entry.share * 100);
        return (
          <View key={entry.course} style={styles.row}>
            <View style={styles.headerRow}>
              <View style={styles.titleBlock}>
                <Text style={styles.glyph}>{theme.glyph}</Text>
                <View>
                  <Text style={styles.course}>{entry.course}</Text>
                  <Text style={styles.count}>{pluralise(entry.count, 'dish', 'dishes')}</Text>
                </View>
              </View>
              <View style={styles.priceBlock}>
                <Text style={styles.average}>{formatCurrency(entry.averagePrice)}</Text>
                <Text style={styles.averageLabel}>average</Text>
              </View>
            </View>

            <View style={styles.track}>
              <View
                style={[
                  styles.fill,
                  {
                    width: `${Math.max(share, entry.count > 0 ? 4 : 0)}%`,
                    backgroundColor: theme.accent,
                  },
                ]}
              />
            </View>
            <View style={styles.footerRow}>
              <Text style={styles.footerText}>{share}% of the menu</Text>
              <Text style={styles.footerText}>
                {formatCurrency(entry.totalValue)} total
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.lg,
  },
  row: {
    gap: spacing.xs + 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  glyph: {
    fontSize: 18,
  },
  course: {
    ...typography.bodyStrong,
    color: colors.ink,
  },
  count: {
    ...typography.caption,
    color: colors.muted,
  },
  priceBlock: {
    alignItems: 'flex-end',
  },
  average: {
    ...typography.bodyStrong,
    color: colors.primaryDark,
    fontVariant: ['tabular-nums'],
  },
  averageLabel: {
    ...typography.caption,
    fontSize: 10,
    color: colors.muted,
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerText: {
    ...typography.caption,
    fontSize: 11,
    color: colors.muted,
  },
});
