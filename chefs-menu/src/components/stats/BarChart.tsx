import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../../theme';

export interface BarDatum {
  label: string;
  value: number;
  /** Pre-formatted value shown on the right of the bar. */
  displayValue: string;
  color?: string;
}

interface BarChartProps {
  data: BarDatum[];
  emptyMessage?: string;
}

/** Compact horizontal bar chart built from plain views (no chart library). */
export function BarChart({ data, emptyMessage = 'No data yet.' }: BarChartProps) {
  const max = Math.max(...data.map((entry) => entry.value), 0);

  if (max === 0) {
    return <Text style={styles.empty}>{emptyMessage}</Text>;
  }

  return (
    <View style={styles.wrapper}>
      {data.map((entry) => {
        const ratio = entry.value / max;
        const width = ratio === 0 ? 0 : Math.max(ratio * 100, 6);
        return (
          <View key={entry.label} style={styles.row}>
            <Text style={styles.label} numberOfLines={2}>
              {entry.label}
            </Text>
            <View style={styles.track}>
              <View
                style={[
                  styles.fill,
                  {
                    width: `${width}%`,
                    backgroundColor: entry.color ?? colors.primary,
                  },
                ]}
              />
            </View>
            <Text style={styles.value}>{entry.displayValue}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm + 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    ...typography.caption,
    color: colors.inkSoft,
    width: 92,
  },
  track: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 5,
  },
  value: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.ink,
    minWidth: 48,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  empty: {
    ...typography.body,
    color: colors.muted,
    textAlign: 'center',
    paddingVertical: spacing.md,
  },
});
