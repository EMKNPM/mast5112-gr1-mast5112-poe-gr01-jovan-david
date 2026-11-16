import { StyleSheet, Text, View } from 'react-native';

import { Button } from './Button';
import { colors, spacing, typography } from '../../theme';

interface EmptyStateProps {
  glyph: string;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  testID?: string;
}

/** Friendly placeholder shown whenever a list has nothing to display. */
export function EmptyState({
  glyph,
  title,
  message,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
  testID,
}: EmptyStateProps) {
  return (
    <View style={styles.wrapper} testID={testID}>
      <View style={styles.glyphCircle}>
        <Text style={styles.glyph}>{glyph}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} style={styles.action} />
      ) : null}
      {secondaryLabel && onSecondary ? (
        <Button
          label={secondaryLabel}
          onPress={onSecondary}
          variant="ghost"
          style={styles.secondary}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  glyphCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  glyph: {
    fontSize: 28,
  },
  title: {
    ...typography.title,
    color: colors.ink,
    textAlign: 'center',
  },
  message: {
    ...typography.body,
    color: colors.muted,
    textAlign: 'center',
    maxWidth: 300,
  },
  action: {
    marginTop: spacing.md,
    alignSelf: 'stretch',
    maxWidth: 300,
    minWidth: 220,
  },
  secondary: {
    marginTop: spacing.xs,
  },
});
