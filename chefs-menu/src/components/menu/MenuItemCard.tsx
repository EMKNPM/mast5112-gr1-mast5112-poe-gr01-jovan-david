import { StyleSheet, Text, View } from 'react-native';

import { Badge, type BadgeTone } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { formatCurrency, formatDate } from '../../utils/format';
import { colors, spacing, typography } from '../../theme';
import type { Course, MenuItem } from '../../types';

const courseTones: Record<Course, BadgeTone> = {
  Starter: 'starter',
  Main: 'main',
  Dessert: 'dessert',
};

interface MenuItemCardProps {
  item: MenuItem;
  onEdit: (item: MenuItem) => void;
  onDelete: (item: MenuItem) => void;
}

/** One dish on the menu, with its price, status and quick actions. */
export function MenuItemCard({ item, onEdit, onDelete }: MenuItemCardProps) {
  return (
    <Card style={styles.card} padded={false} testID={`dish-card-${item.id}`}>
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={styles.price}>{formatCurrency(item.price)}</Text>
        </View>

        <View style={styles.badgeRow}>
          <Badge label={item.course} tone={courseTones[item.course]} />
          <Badge
            label={item.available ? 'Available' : 'Sold out'}
            tone={item.available ? 'success' : 'warning'}
            dot
          />
        </View>

        {item.description ? (
          <Text style={styles.description} numberOfLines={2}>
            {item.description}
          </Text>
        ) : null}
      </View>

      <View style={styles.footer}>
        <Text style={styles.meta}>Updated {formatDate(item.updatedAt)}</Text>
        <View style={styles.actions}>
          <Button
            label="Edit"
            icon="✏️"
            variant="ghost"
            onPress={() => onEdit(item)}
            accessibilityLabel={`Edit ${item.name}`}
            testID={`edit-dish-${item.id}`}
          />
          <Button
            label="Delete"
            icon="🗑️"
            variant="ghost"
            onPress={() => onDelete(item)}
            accessibilityLabel={`Delete ${item.name}`}
            testID={`delete-dish-${item.id}`}
          />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
  body: {
    padding: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  name: {
    ...typography.subtitle,
    fontSize: 16,
    color: colors.ink,
    flex: 1,
  },
  price: {
    ...typography.price,
    color: colors.primaryDark,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs + 2,
  },
  description: {
    ...typography.body,
    color: colors.muted,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surfaceMuted,
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    paddingVertical: spacing.xs,
  },
  meta: {
    ...typography.caption,
    fontSize: 11,
    color: colors.muted,
    flexShrink: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
