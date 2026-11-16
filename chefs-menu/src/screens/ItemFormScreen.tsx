import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { MenuForm } from '../components/menu/MenuForm';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { spacing } from '../theme';
import type { MenuItem, MenuItemInput } from '../types';

// Reference: React Native — KeyboardAvoidingView
// (https://reactnative.dev/docs/keyboardavoidingview)

interface ItemFormScreenProps {
  editingItem: MenuItem | null;
  items: MenuItem[];
  onAdd: (input: MenuItemInput) => MenuItem;
  onUpdate: (id: string, input: MenuItemInput) => MenuItem | null;
  onFinished: (message: string) => void;
  onCancel: () => void;
}

/** Hosts the add/edit form and reports a clear success message on save. */
export function ItemFormScreen({
  editingItem,
  items,
  onAdd,
  onUpdate,
  onFinished,
  onCancel,
}: ItemFormScreenProps) {
  const handleSubmit = (input: MenuItemInput) => {
    if (editingItem) {
      const updated = onUpdate(editingItem.id, input);
      onFinished(
        updated ? `“${input.name}” updated on the menu.` : 'That dish no longer exists.',
      );
      return;
    }

    onAdd(input);
    onFinished(`“${input.name}” added to the menu.`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          eyebrow={editingItem ? 'Editing an existing dish' : 'New dish'}
          title={editingItem ? 'Edit menu item' : 'Add a menu item'}
          subtitle={
            editingItem
              ? 'Changes are saved to the menu as soon as you confirm.'
              : 'Fill in the details below. Required fields are marked with an asterisk.'
          }
        />
        <View style={styles.formWrapper}>
          <MenuForm
            initialItem={editingItem}
            items={items}
            onSubmit={handleSubmit}
            onCancel={onCancel}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    paddingBottom: spacing.xxl,
  },
  formWrapper: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
});
