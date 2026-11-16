import { useMemo, useState } from 'react';
import { ActivityIndicator, SectionList, StyleSheet, Text, View } from 'react-native';

import { CourseSectionHeader } from '../components/menu/CourseSectionHeader';
import { FilterBar } from '../components/menu/FilterBar';
import { MenuItemCard } from '../components/menu/MenuItemCard';
import { SearchBar } from '../components/menu/SearchBar';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { EmptyState } from '../components/ui/EmptyState';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { useToast } from '../components/ui/Toast';
import { colors, spacing, typography } from '../theme';
import type { Course, MenuFilters, MenuItem } from '../types';
import {
  applyFilters,
  DEFAULT_FILTERS,
  groupItemsByCourse,
  sortItems,
  type MenuSection,
} from '../utils/searchFilter';
import { pluralise } from '../utils/format';

// Reference: React Native — SectionList (https://reactnative.dev/docs/sectionlist)
// Reference: React — useMemo (https://react.dev/reference/react/useMemo)

interface MenuScreenProps {
  items: MenuItem[];
  loading: boolean;
  onAddDish: () => void;
  onEditDish: (item: MenuItem) => void;
  onDeleteDish: (id: string) => void;
}

/** Browse, search and manage every dish on the menu. */
export function MenuScreen({
  items,
  loading,
  onAddDish,
  onEditDish,
  onDeleteDish,
}: MenuScreenProps) {
  const [filters, setFilters] = useState<MenuFilters>(DEFAULT_FILTERS);
  const [pendingDelete, setPendingDelete] = useState<MenuItem | null>(null);
  const { showToast } = useToast();

  const filteredItems = useMemo(
    () => sortItems(applyFilters(items, filters), filters.sort),
    [items, filters],
  );

  const sections = useMemo(() => groupItemsByCourse(filteredItems), [filteredItems]);

  const courseCounts = useMemo(() => {
    const matchingCourse = applyFilters(items, { ...filters, course: 'All' });
    const counts = {
      All: matchingCourse.length,
      Starter: 0,
      Main: 0,
      Dessert: 0,
    } as Record<Course | 'All', number>;
    matchingCourse.forEach((item) => {
      counts[item.course] += 1;
    });
    return counts;
  }, [items, filters]);

  const availableCount = items.filter((item) => item.available).length;
  const filtersApplied = filteredItems.length !== items.length;

  const updateFilters = (patch: Partial<MenuFilters>) => {
    setFilters((current) => ({ ...current, ...patch }));
  };

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  const confirmDelete = () => {
    if (!pendingDelete) return;
    onDeleteDish(pendingDelete.id);
    showToast(`“${pendingDelete.name}” removed from the menu.`, 'success');
    setPendingDelete(null);
  };

  if (loading) {
    return (
      <View style={styles.loadingWrapper}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading your menu…</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScreenHeader
        eyebrow="Chef's Kitchen"
        title="Tonight's Menu"
        subtitle={`${pluralise(items.length, 'dish', 'dishes')} · ${availableCount} available`}
      />

      <View style={styles.controls}>
        <SearchBar
          value={filters.query}
          onChangeText={(query) => updateFilters({ query })}
        />
        <FilterBar
          filters={filters}
          courseCounts={courseCounts}
          onChange={updateFilters}
          onClear={clearFilters}
        />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>
            {filtersApplied
              ? `Showing ${filteredItems.length} of ${items.length} dishes`
              : `${pluralise(items.length, 'dish', 'dishes')} on the menu`}
          </Text>
          {filtersApplied ? (
            <Text style={styles.summaryHint}>Tap “Clear all” to reset</Text>
          ) : null}
        </View>
      </View>

      <SectionList<MenuItem, MenuSection>
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuItemCard item={item} onEdit={onEditDish} onDelete={setPendingDelete} />
        )}
        renderSectionHeader={({ section }) => (
          <CourseSectionHeader
            title={section.title}
            description={section.description}
            count={section.data.length}
            accent={section.accent}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          items.length === 0 ? (
            <EmptyState
              glyph="🍽️"
              title="Your menu is empty"
              message="Add your first dish to start building the menu for service."
              actionLabel="Add your first dish"
              onAction={onAddDish}
              testID="empty-menu"
            />
          ) : (
            <EmptyState
              glyph="🔍"
              title="No dishes match your search"
              message="Try a different keyword, widen the price range or clear the filters."
              actionLabel="Clear search & filters"
              onAction={clearFilters}
              testID="empty-results"
            />
          )
        }
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        testID="menu-list"
      />

      <ConfirmDialog
        visible={pendingDelete !== null}
        title="Delete this dish?"
        message={
          pendingDelete
            ? `“${pendingDelete.name}” will be removed from the menu. This cannot be undone.`
            : ''
        }
        confirmLabel="Delete dish"
        destructive
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  controls: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xs,
    gap: spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: spacing.xs,
  },
  summaryText: {
    ...typography.caption,
    color: colors.muted,
  },
  summaryHint: {
    ...typography.caption,
    fontSize: 11,
    color: colors.primary,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    flexGrow: 1,
  },
  separator: {
    height: spacing.md,
  },
  loadingWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  loadingText: {
    ...typography.body,
    color: colors.muted,
  },
});
