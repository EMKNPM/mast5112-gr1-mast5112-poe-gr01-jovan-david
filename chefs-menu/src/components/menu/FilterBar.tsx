import { useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import { Field } from '../ui/Field';
import { colors, radius, spacing, typography } from '../../theme';
import {
  COURSES,
  SORT_OPTIONS,
  type AvailabilityFilter,
  type Course,
  type MenuFilters,
  type SortKey,
} from '../../types';
import { countActiveFilters } from '../../utils/searchFilter';

// Reference: Expo — Picker (https://docs.expo.dev/versions/v54.0.0/sdk/picker/)

type CourseOption = Course | 'All';

const COURSE_OPTIONS: CourseOption[] = ['All', ...COURSES];
const AVAILABILITY_OPTIONS: AvailabilityFilter[] = ['All', 'Available', 'Unavailable'];

interface FilterBarProps {
  filters: MenuFilters;
  courseCounts: Record<CourseOption, number>;
  onChange: (patch: Partial<MenuFilters>) => void;
  onClear: () => void;
}

/**
 * Course chips stay visible at all times; the panel adds availability, a price
 * range and sorting for finer searches.
 */
export function FilterBar({ filters, courseCounts, onChange, onClear }: FilterBarProps) {
  const [open, setOpen] = useState(false);
  const activeCount = countActiveFilters(filters);

  return (
    <View style={styles.wrapper}>
      <View style={styles.courseRow}>
        {COURSE_OPTIONS.map((option) => (
          <Chip
            key={option}
            label={option === 'All' ? 'All' : option}
            count={courseCounts[option]}
            active={filters.course === option}
            onPress={() => onChange({ course: option })}
            testID={`course-filter-${option}`}
          />
        ))}
      </View>

      <View style={styles.toolbarRow}>
        <Pressable
          onPress={() => setOpen((value) => !value)}
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          accessibilityLabel="Toggle advanced filters"
          testID="toggle-filters"
          style={({ pressed }) => [styles.filterToggle, pressed ? styles.pressed : null]}
        >
          <Text style={styles.filterToggleLabel}>
            {open ? 'Hide filters' : 'Filters'}
          </Text>
          {activeCount > 0 ? (
            <View style={styles.countPill}>
              <Text style={styles.countPillLabel}>{activeCount}</Text>
            </View>
          ) : null}
          <Text style={styles.chevron}>{open ? '▴' : '▾'}</Text>
        </Pressable>

        {activeCount > 0 ? (
          <Pressable
            onPress={onClear}
            accessibilityRole="button"
            accessibilityLabel="Clear all filters"
            testID="clear-filters"
            style={({ pressed }) => [pressed ? styles.pressed : null]}
          >
            <Text style={styles.clearLabel}>Clear all</Text>
          </Pressable>
        ) : null}
      </View>

      {open ? (
        <View style={styles.panel} testID="filter-panel">
          <View style={styles.panelGroup}>
            <Text style={styles.panelLabel}>Availability</Text>
            <View style={styles.chipRow}>
              {AVAILABILITY_OPTIONS.map((option) => (
                <Chip
                  key={option}
                  label={option}
                  active={filters.availability === option}
                  onPress={() => onChange({ availability: option })}
                  testID={`availability-filter-${option}`}
                />
              ))}
            </View>
          </View>

          <View style={styles.panelGroup}>
            <Text style={styles.panelLabel}>Price range</Text>
            <View style={styles.priceRow}>
              <View style={styles.priceField}>
                <Field
                  label="Minimum"
                  value={filters.minPrice}
                  onChangeText={(minPrice) => onChange({ minPrice })}
                  placeholder="0"
                  keyboardType="numeric"
                  currency
                  testID="min-price-input"
                />
              </View>
              <View style={styles.priceField}>
                <Field
                  label="Maximum"
                  value={filters.maxPrice}
                  onChangeText={(maxPrice) => onChange({ maxPrice })}
                  placeholder="500"
                  keyboardType="numeric"
                  currency
                  testID="max-price-input"
                />
              </View>
            </View>
          </View>

          <View style={styles.panelGroup}>
            <Text style={styles.panelLabel}>Sort by</Text>
            <View style={styles.pickerShell}>
              <Picker
                selectedValue={filters.sort}
                onValueChange={(value) => onChange({ sort: value as SortKey })}
                dropdownIconColor={colors.inkSoft}
                accessibilityLabel="Sort menu items"
                testID="sort-picker"
                style={styles.picker}
              >
                {SORT_OPTIONS.map((option) => (
                  <Picker.Item
                    key={option.key}
                    label={option.label}
                    value={option.key}
                    color={colors.ink}
                  />
                ))}
              </Picker>
            </View>
          </View>

          <Button
            label="Reset filters"
            variant="secondary"
            icon="↺"
            onPress={onClear}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  courseRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  toolbarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
  },
  filterToggleLabel: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.inkSoft,
  },
  chevron: {
    fontSize: 10,
    color: colors.muted,
  },
  countPill: {
    minWidth: 18,
    height: 18,
    paddingHorizontal: 5,
    borderRadius: 9,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countPillLabel: {
    ...typography.caption,
    fontSize: 10,
    color: colors.white,
    fontWeight: '700',
  },
  clearLabel: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.7,
  },
  panel: {
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  panelGroup: {
    gap: spacing.sm,
  },
  panelLabel: {
    ...typography.overline,
    fontSize: 10,
    color: colors.muted,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  priceRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  priceField: {
    flex: 1,
  },
  pickerShell: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  picker: {
    height: 48,
    color: colors.ink,
    borderWidth: 0,
    backgroundColor: colors.surface,
  },
});
