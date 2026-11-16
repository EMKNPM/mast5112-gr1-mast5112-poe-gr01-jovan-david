import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

export type TabKey = 'menu' | 'form' | 'stats';

export const TABS: Array<{ key: TabKey; label: string; glyph: string }> = [
  { key: 'menu', label: 'Menu', glyph: '🍽️' },
  { key: 'form', label: 'Add dish', glyph: '➕' },
  { key: 'stats', label: 'Statistics', glyph: '📊' },
];

interface TabBarProps {
  active: TabKey;
  onChange: (key: TabKey) => void;
}

/** Bottom navigation between the menu, the add form and statistics. */
export function TabBar({ active, onChange }: TabBarProps) {
  return (
    <View style={styles.bar} accessibilityRole="tablist" testID="tab-bar">
      {TABS.map((tab) => {
        const selected = tab.key === active;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={tab.label}
            testID={`tab-${tab.key}`}
            style={({ pressed }) => [
              styles.tab,
              selected ? styles.tabActive : null,
              pressed ? styles.pressed : null,
            ]}
          >
            <Text style={styles.glyph}>{tab.glyph}</Text>
            <Text style={[styles.label, selected ? styles.labelActive : null]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm + 2,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.md,
  },
  tabActive: {
    backgroundColor: colors.primarySoft,
  },
  pressed: {
    opacity: 0.75,
  },
  glyph: {
    fontSize: 17,
  },
  label: {
    ...typography.caption,
    fontSize: 11,
    color: colors.muted,
    fontWeight: '600',
  },
  labelActive: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
});
