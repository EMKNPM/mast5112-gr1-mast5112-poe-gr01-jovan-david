import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius, shadows, spacing } from '../../theme';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Adds the default inner padding; disable for charts that control their own. */
  padded?: boolean;
  muted?: boolean;
  testID?: string;
}

/** Rounded surface used for every block of content. */
export function Card({ children, style, padded = true, muted = false, testID }: CardProps) {
  return (
    <View
      testID={testID}
      style={[
        styles.card,
        padded ? styles.padded : null,
        muted ? styles.muted : null,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  padded: {
    padding: spacing.lg,
  },
  muted: {
    backgroundColor: colors.surfaceMuted,
  },
});
