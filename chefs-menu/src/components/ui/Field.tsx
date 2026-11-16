import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { colors, radius, spacing, typography } from '../../theme';

// Reference: React Native — TextInput (https://reactnative.dev/docs/textinput)

interface FieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
  hint?: string;
  /** Shows `R` inside the input, aligned to the value. */
  currency?: boolean;
  /** Adds a live character counter, e.g. `24/120`. */
  maxLength?: number;
  required?: boolean;
  testID?: string;
}

/** Labelled text input with inline validation feedback. */
export function Field({
  label,
  value,
  onChangeText,
  error,
  hint,
  currency = false,
  maxLength,
  required = false,
  multiline = false,
  testID,
  ...inputProps
}: FieldProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>
          {label}
          {required ? <Text style={styles.required}> *</Text> : null}
        </Text>
        {typeof maxLength === 'number' ? (
          <Text style={[styles.counter, value.length > maxLength ? styles.counterOver : null]}>
            {value.length}/{maxLength}
          </Text>
        ) : null}
      </View>

      <View
        style={[
          styles.inputShell,
          multiline ? styles.multilineShell : null,
          error ? styles.inputShellError : null,
        ]}
      >
        {currency ? <Text style={styles.currency}>R</Text> : null}
        <TextInput
          {...inputProps}
          testID={testID}
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          maxLength={maxLength}
          placeholderTextColor={colors.muted}
          accessibilityLabel={label}
          style={[
            styles.input,
            currency ? styles.inputWithCurrency : null,
            multiline ? styles.multilineInput : null,
          ]}
        />
      </View>

      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : hint ? (
        <Text style={styles.hint}>{hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs + 2,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    ...typography.caption,
    color: colors.inkSoft,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  required: {
    color: colors.primary,
  },
  counter: {
    ...typography.caption,
    fontSize: 11,
    color: colors.muted,
  },
  counterOver: {
    color: colors.danger,
  },
  inputShell: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    minHeight: 48,
  },
  multilineShell: {
    alignItems: 'flex-start',
    paddingVertical: spacing.sm,
    minHeight: 92,
  },
  inputShellError: {
    borderColor: colors.danger,
    backgroundColor: '#FFF9F8',
  },
  currency: {
    ...typography.bodyStrong,
    color: colors.muted,
    marginRight: spacing.xs,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.ink,
    paddingVertical: spacing.sm,
  },
  inputWithCurrency: {
    paddingLeft: 0,
  },
  multilineInput: {
    textAlignVertical: 'top',
    minHeight: 76,
  },
  error: {
    ...typography.caption,
    color: colors.danger,
  },
  hint: {
    ...typography.caption,
    color: colors.muted,
  },
});
