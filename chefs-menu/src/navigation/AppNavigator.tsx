import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useToast } from '../components/ui/Toast';
import { ItemFormScreen } from '../screens/ItemFormScreen';
import { MenuScreen } from '../screens/MenuScreen';
import { StatisticsScreen } from '../screens/StatisticsScreen';
import type { UseMenuResult } from '../hooks/useMenu';
import { colors, radius, spacing, typography } from '../theme';
import type { MenuItem } from '../types';
import { TabBar, type TabKey } from './TabBar';

interface AppNavigatorProps {
  menu: UseMenuResult;
}

/** Keeps the active tab, the dish being edited and the shared menu state. */
export function AppNavigator({ menu }: AppNavigatorProps) {
  const [tab, setTab] = useState<TabKey>('menu');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formKey, setFormKey] = useState(0);
  const { showToast } = useToast();

  const openAddForm = () => {
    setEditingItem(null);
    setFormKey((key) => key + 1);
    setTab('form');
  };

  const openEditForm = (item: MenuItem) => {
    setEditingItem(item);
    setFormKey((key) => key + 1);
    setTab('form');
  };

  const handleTabChange = (next: TabKey) => {
    if (next === 'form') {
      openAddForm();
      return;
    }
    setEditingItem(null);
    setTab(next);
  };

  const handleFinished = (message: string) => {
    showToast(message, 'success');
    setEditingItem(null);
    setTab('menu');
  };

  return (
    <View style={styles.root}>
      {menu.error ? (
        <Pressable
          style={styles.errorBanner}
          onPress={menu.clearError}
          accessibilityRole="button"
          accessibilityLabel="Dismiss error message"
        >
          <Text style={styles.errorText}>{menu.error}</Text>
          <Text style={styles.errorDismiss}>Dismiss</Text>
        </Pressable>
      ) : null}

      <View style={styles.content}>
        {tab === 'menu' ? (
          <MenuScreen
            items={menu.items}
            loading={menu.loading}
            onAddDish={openAddForm}
            onEditDish={openEditForm}
            onDeleteDish={menu.deleteItem}
          />
        ) : null}

        {tab === 'form' ? (
          <ItemFormScreen
            key={formKey}
            editingItem={editingItem}
            items={menu.items}
            onAdd={menu.addItem}
            onUpdate={menu.updateItem}
            onFinished={handleFinished}
            onCancel={() => {
              setEditingItem(null);
              setTab('menu');
            }}
          />
        ) : null}

        {tab === 'stats' ? (
          <StatisticsScreen
            items={menu.items}
            onAddDish={openAddForm}
            onRestoreSamples={menu.restoreSamples}
          />
        ) : null}
      </View>

      <TabBar active={tab} onChange={handleTabChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSoft,
    borderWidth: 1,
    borderColor: '#F0C6C2',
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
    flex: 1,
  },
  errorDismiss: {
    ...typography.caption,
    color: colors.danger,
    fontWeight: '700',
  },
});
