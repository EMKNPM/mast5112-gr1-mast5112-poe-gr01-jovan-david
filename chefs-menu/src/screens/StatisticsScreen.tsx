import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BarChart, type BarDatum } from '../components/stats/BarChart';
import { CourseBreakdown } from '../components/stats/CourseBreakdown';
import { StatTile } from '../components/stats/StatTile';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EmptyState } from '../components/ui/EmptyState';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { useToast } from '../components/ui/Toast';
import { colors, courseTheme, spacing, typography } from '../theme';
import type { MenuItem } from '../types';
import { formatCompactCurrency, formatCurrency, pluralise } from '../utils/format';
import { buildInsights, computeMenuStatistics } from '../utils/statistics';

// Reference: React — useMemo (https://react.dev/reference/react/useMemo)

interface StatisticsScreenProps {
  items: MenuItem[];
  onAddDish: () => void;
  onRestoreSamples: () => void;
}

/** Live statistics derived from the current menu. */
export function StatisticsScreen({
  items,
  onAddDish,
  onRestoreSamples,
}: StatisticsScreenProps) {
  const stats = useMemo(() => computeMenuStatistics(items), [items]);
  const insights = useMemo(() => buildInsights(stats), [stats]);
  const [restoreVisible, setRestoreVisible] = useState(false);
  const { showToast } = useToast();

  if (!stats.hasItems) {
    return (
      <View style={styles.root}>
        <ScreenHeader
          eyebrow="Insights"
          title="Menu statistics"
          subtitle="Nothing to measure yet"
        />
        <EmptyState
          glyph="📊"
          title="No dishes to analyse"
          message="Add a few dishes and this page will fill with averages, price ranges and course balance."
          actionLabel="Add a dish"
          onAction={onAddDish}
          testID="empty-stats"
        />
      </View>
    );
  }

  const courseBars: BarDatum[] = stats.courses.map((entry) => ({
    label: entry.course,
    value: entry.count,
    displayValue: String(entry.count),
    color: courseTheme[entry.course].accent,
  }));

  const averageBars: BarDatum[] = stats.courses.map((entry) => ({
    label: entry.course,
    value: entry.averagePrice,
    displayValue: formatCompactCurrency(entry.averagePrice),
    color: courseTheme[entry.course].accent,
  }));

  const bucketBars: BarDatum[] = stats.buckets.map((bucket) => ({
    label: bucket.label,
    value: bucket.count,
    displayValue: String(bucket.count),
    color: colors.accent,
  }));

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          eyebrow="Insights"
          title="Menu statistics"
          subtitle={`Updated live from ${pluralise(stats.totalItems, 'dish', 'dishes')}`}
        />

        <View style={styles.tiles}>
          <StatTile
            label="Total dishes"
            value={String(stats.totalItems)}
            caption={`${pluralise(stats.availableCount, 'dish', 'dishes')} available`}
            glyph="🍽️"
            accent={colors.primary}
          />
          <StatTile
            label="Average price"
            value={formatCurrency(stats.averagePrice)}
            caption={`Median ${formatCurrency(stats.medianPrice)}`}
            glyph="💸"
            accent={colors.success}
          />
          <StatTile
            label="Available now"
            value={`${stats.availableCount}/${stats.totalItems}`}
            caption={`${stats.unavailableCount} sold out`}
            glyph="✅"
            accent={colors.accent}
          />
          <StatTile
            label="Menu value"
            value={formatCurrency(stats.totalValue)}
            caption="All dishes added together"
            glyph="🧾"
            accent={courseTheme.Dessert.accent}
          />
        </View>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Dishes per course</Text>
          <BarChart data={courseBars} />
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Average price per course</Text>
          <Text style={styles.cardCaption}>
            Where the value of the menu sits for guests.
          </Text>
          <BarChart data={averageBars} />
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Course breakdown</Text>
          <CourseBreakdown courses={stats.courses} />
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Price distribution</Text>
          <BarChart data={bucketBars} />
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Highlights</Text>
          {stats.highestPriceItem ? (
            <View style={styles.highlightRow}>
              <Text style={styles.highlightLabel}>Most expensive</Text>
              <Text style={styles.highlightValue} numberOfLines={1}>
                {stats.highestPriceItem.name} · {formatCurrency(stats.highestPriceItem.price)}
              </Text>
            </View>
          ) : null}
          {stats.lowestPriceItem ? (
            <View style={styles.highlightRow}>
              <Text style={styles.highlightLabel}>Most affordable</Text>
              <Text style={styles.highlightValue} numberOfLines={1}>
                {stats.lowestPriceItem.name} · {formatCurrency(stats.lowestPriceItem.price)}
              </Text>
            </View>
          ) : null}
          <View style={styles.highlightRow}>
            <Text style={styles.highlightLabel}>Most common course</Text>
            <Text style={styles.highlightValue}>{stats.mostCommonCourse ?? '—'}</Text>
          </View>
          <View style={styles.highlightRow}>
            <Text style={styles.highlightLabel}>Average vs median</Text>
            <Text style={styles.highlightValue}>
              {formatCurrency(stats.averagePrice)} / {formatCurrency(stats.medianPrice)}
            </Text>
          </View>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>What this means</Text>
          {insights.map((insight) => (
            <View key={insight} style={styles.insightRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.insightText}>{insight}</Text>
            </View>
          ))}
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Sample data</Text>
          <Text style={styles.cardCaption}>
            Restore the original ten dishes if you want to start over. Your current
            edits will be replaced.
          </Text>
          <Button
            label="Restore sample menu"
            variant="secondary"
            icon="↺"
            onPress={() => setRestoreVisible(true)}
          />
        </Card>
      </ScrollView>

      <ConfirmDialog
        visible={restoreVisible}
        title="Restore sample menu?"
        message="This replaces every dish with the original sample menu."
        confirmLabel="Restore"
        destructive
        onConfirm={() => {
          onRestoreSamples();
          setRestoreVisible(false);
          showToast('Sample menu restored.', 'info');
        }}
        onCancel={() => setRestoreVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  tiles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  card: {
    gap: spacing.sm,
  },
  cardTitle: {
    ...typography.subtitle,
    color: colors.ink,
  },
  cardCaption: {
    ...typography.caption,
    color: colors.muted,
    marginTop: -4,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  highlightLabel: {
    ...typography.caption,
    color: colors.muted,
    flexShrink: 0,
  },
  highlightValue: {
    ...typography.bodyStrong,
    fontSize: 13,
    color: colors.ink,
    flexShrink: 1,
    textAlign: 'right',
  },
  insightRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  bullet: {
    ...typography.body,
    color: colors.primary,
    lineHeight: 20,
  },
  insightText: {
    ...typography.body,
    color: colors.inkSoft,
    flex: 1,
  },
});
