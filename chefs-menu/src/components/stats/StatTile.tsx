import { StyleSheet, Text, View } from 'react-native';

import { Card } from '../ui/Card';
import { colors, spacing, typography } from '../../theme';

interface StatTileProps {
  label: string;
  value: string;
  caption?: string;
  accent?: string;
  glyph?: string;
}

/** A single headline metric on the statistics screen. */
export function StatTile({
  label,
  value,
  caption,
  accent = colors.primary,
  glyph,
}: StatTileProps) {
  return (
    <Card style={styles.tile}>
      <View style={styles.topRow}>
        <Text style={styles.label}>{label}</Text>
        {glyph ? <Text style={styles.glyph}>{glyph}</Text> : null}
      </View>
      <Text style={styles.value} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <View style={[styles.underline, { backgroundColor: accent }]} />
      {caption ? <Text style={styles.caption}>{caption}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  tile: {
    flexGrow: 1,
    flexBasis: '47%',
    gap: spacing.xs,
    padding: spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
  },
  label: {
    ...typography.overline,
    fontSize: 10,
    color: colors.muted,
    flexShrink: 1,
  },
  glyph: {
    fontSize: 13,
  },
  value: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: colors.ink,
    letterSpacing: -0.4,
  },
  underline: {
    width: 26,
    height: 3,
    borderRadius: 2,
    marginTop: 2,
  },
  caption: {
    ...typography.caption,
    fontSize: 11,
    color: colors.muted,
  },
});
