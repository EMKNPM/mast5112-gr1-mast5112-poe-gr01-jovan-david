import { useEffect, useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { Field } from '../ui/Field';
import { colors, radius, spacing, typography } from '../../theme';
import {
  COURSES,
  type MenuFieldName,
  type MenuFormErrors,
  type MenuItem,
  type MenuItemDraft,
  type MenuItemInput,
} from '../../types';
import {
  draftToInput,
  isDraftDirty,
  MENU_LIMITS,
  toDraft,
  validateMenuItemDraft,
} from '../../utils/validation';

// Reference: React Native — Switch (https://reactnative.dev/docs/switch)
// Reference: Expo — Picker (https://docs.expo.dev/versions/v54.0.0/sdk/picker/)

interface MenuFormProps {
  initialItem: MenuItem | null;
  items: MenuItem[];
  onSubmit: (input: MenuItemInput) => void;
  onCancel: () => void;
}

/**
 * Reusable add/edit form. The same component handles both modes so validation,
 * layout and messaging stay consistent.
 */
export function MenuForm({ initialItem, items, onSubmit, onCancel }: MenuFormProps) {
  const initialDraft = toDraft(initialItem);
  const [draft, setDraft] = useState<MenuItemDraft>(initialDraft);
  const [errors, setErrors] = useState<MenuFormErrors>({});
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [discardVisible, setDiscardVisible] = useState(false);

  useEffect(() => {
    setDraft(initialDraft);
    setErrors({});
    setShowAllErrors(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialItem?.id]);

  const editingId = initialItem?.id;
  const dirty = isDraftDirty(draft, initialDraft);

  const update = (patch: Partial<MenuItemDraft>) => {
    const next = { ...draft, ...patch };
    setDraft(next);
    if (showAllErrors) {
      setErrors(validateMenuItemDraft(next, items, editingId).errors);
    }
  };

  const validateField = (field: MenuFieldName) => {
    const result = validateMenuItemDraft(draft, items, editingId);
    setErrors((previous) => ({ ...previous, [field]: result.errors[field] }));
  };

  const handleSubmit = () => {
    const result = validateMenuItemDraft(draft, items, editingId);
    setErrors(result.errors);
    setShowAllErrors(true);
    if (!result.valid) return;
    onSubmit(draftToInput(draft));
  };

  const handleCancel = () => {
    if (dirty) {
      setDiscardVisible(true);
      return;
    }
    onCancel();
  };

  const errorCount = Object.keys(errors).length;

  return (
    <View style={styles.wrapper}>
      {showAllErrors && errorCount > 0 ? (
        <View style={styles.errorBanner} accessibilityLiveRegion="polite">
          <Text style={styles.errorBannerTitle}>
            Please fix {errorCount === 1 ? 'one field' : `${errorCount} fields`} before saving.
          </Text>
          <Text style={styles.errorBannerBody}>
            Errors are highlighted in red underneath each input.
          </Text>
        </View>
      ) : null}

      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Dish details</Text>

        <Field
          label="Dish name"
          required
          value={draft.name}
          onChangeText={(name) => update({ name })}
          onBlur={() => validateField('name')}
          placeholder="e.g. Slow-braised lamb shank"
          error={errors.name}
          maxLength={MENU_LIMITS.nameMax}
          returnKeyType="next"
          testID="dish-name-input"
        />

        <View style={styles.pickerGroup}>
          <Text style={styles.fieldLabel}>
            Course<Text style={styles.required}> *</Text>
          </Text>
          <View
            style={[styles.pickerShell, errors.course ? styles.pickerShellError : null]}
          >
            <Picker
              selectedValue={draft.course}
              onValueChange={(value) => {
                update({ course: value });
                setErrors((previous) => ({ ...previous, course: undefined }));
              }}
              dropdownIconColor={colors.inkSoft}
              accessibilityLabel="Course"
              testID="dish-course-picker"
              style={styles.picker}
            >
              {COURSES.map((course) => (
                <Picker.Item key={course} label={course} value={course} color={colors.ink} />
              ))}
            </Picker>
          </View>
          {errors.course ? <Text style={styles.fieldError}>{errors.course}</Text> : null}
        </View>

        <Field
          label="Description"
          value={draft.description}
          onChangeText={(description) => update({ description })}
          onBlur={() => validateField('description')}
          placeholder="Main ingredients, sides and finishing touches"
          error={errors.description}
          hint="Optional, but it helps guests choose."
          multiline
          maxLength={MENU_LIMITS.descriptionMax}
          testID="dish-description-input"
        />
      </Card>

      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Price & availability</Text>

        <Field
          label="Price"
          required
          value={draft.price}
          onChangeText={(price) => update({ price })}
          onBlur={() => validateField('price')}
          placeholder="95.00"
          error={errors.price}
          hint={`Between R ${MENU_LIMITS.priceMin} and R ${MENU_LIMITS.priceMax}, up to two decimals.`}
          keyboardType="decimal-pad"
          currency
          testID="dish-price-input"
        />

        <View style={styles.switchRow}>
          <View style={styles.switchText}>
            <Text style={styles.switchLabel}>Available for service</Text>
            <Text style={styles.switchHint}>
              Sold-out dishes stay on the menu but are marked unavailable.
            </Text>
          </View>
          <Switch
            value={draft.available}
            onValueChange={(available) => update({ available })}
            trackColor={{ false: colors.surfaceSunken, true: colors.successSoft }}
            thumbColor={draft.available ? colors.success : colors.muted}
            accessibilityLabel="Available for service"
            testID="dish-available-switch"
          />
        </View>
      </Card>

      <View style={styles.submitRow}>
        <Button
          label={initialItem ? 'Save changes' : 'Add dish to menu'}
          icon={initialItem ? '✓' : '+'}
          onPress={handleSubmit}
          testID="submit-dish"
        />
        <Button label="Cancel" variant="ghost" onPress={handleCancel} />
      </View>

      <ConfirmDialog
        visible={discardVisible}
        title="Discard changes?"
        message="Your unsaved edits will be lost."
        confirmLabel="Discard"
        cancelLabel="Keep editing"
        destructive
        onConfirm={() => {
          setDiscardVisible(false);
          onCancel();
        }}
        onCancel={() => setDiscardVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.md,
  },
  errorBanner: {
    backgroundColor: colors.dangerSoft,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: '#F0C6C2',
    padding: spacing.md,
    gap: 2,
  },
  errorBannerTitle: {
    ...typography.bodyStrong,
    color: colors.danger,
  },
  errorBannerBody: {
    ...typography.caption,
    color: colors.danger,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    ...typography.overline,
    color: colors.muted,
  },
  pickerGroup: {
    gap: spacing.xs + 2,
  },
  fieldLabel: {
    ...typography.caption,
    color: colors.inkSoft,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  required: {
    color: colors.primary,
  },
  pickerShell: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  pickerShellError: {
    borderColor: colors.danger,
    backgroundColor: '#FFF9F8',
  },
  picker: {
    height: 48,
    color: colors.ink,
    borderWidth: 0,
    backgroundColor: colors.surface,
  },
  fieldError: {
    ...typography.caption,
    color: colors.danger,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.xs,
  },
  switchText: {
    flex: 1,
    gap: 2,
  },
  switchLabel: {
    ...typography.bodyStrong,
    color: colors.ink,
  },
  switchHint: {
    ...typography.caption,
    color: colors.muted,
  },
  submitRow: {
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
});
