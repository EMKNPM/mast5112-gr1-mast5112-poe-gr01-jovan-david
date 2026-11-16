import type { TextStyle, ViewStyle } from 'react-native';

import type { Course } from './types';

/**
 * Design tokens for the Chef's Menu app.
 * A warm, restaurant-inspired palette keeps every screen consistent.
 */
export const colors = {
  background: '#FBF7F2',
  surface: '#FFFFFF',
  surfaceMuted: '#F5EDE4',
  surfaceSunken: '#EFE4D8',
  ink: '#211A16',
  inkSoft: '#5B4B41',
  muted: '#8A776B',
  border: '#EADFD3',
  primary: '#B4472A',
  primaryDark: '#8C3520',
  primarySoft: '#F8E4DB',
  accent: '#D99A4E',
  success: '#2F7D5A',
  successSoft: '#E3F1E9',
  danger: '#B3261E',
  dangerSoft: '#FBE7E5',
  warning: '#A96A12',
  warningSoft: '#FBEFD9',
  overlay: 'rgba(33, 26, 22, 0.45)',
  white: '#FFFFFF',
  shadow: '#3A2417',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const typography = {
  display: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    letterSpacing: -0.5,
  } as TextStyle,
  title: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    letterSpacing: -0.2,
  } as TextStyle,
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600',
  } as TextStyle,
  body: {
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '400',
  } as TextStyle,
  bodyStrong: {
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '600',
  } as TextStyle,
  caption: {
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '500',
  } as TextStyle,
  overline: {
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  } as TextStyle,
  price: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  } as TextStyle,
};

export const shadows = {
  card: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  } as ViewStyle,
  raised: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  } as ViewStyle,
};

export interface CourseStyle {
  accent: string;
  tint: string;
  glyph: string;
  description: string;
}

/** Per-course colours and copy used by badges, charts and sections. */
export const courseTheme: Record<Course, CourseStyle> = {
  Starter: {
    accent: '#4F7C6A',
    tint: '#E5F0EA',
    glyph: '🥗',
    description: 'Light plates to open the meal',
  },
  Main: {
    accent: '#B4472A',
    tint: '#F8E4DB',
    glyph: '🍖',
    description: 'The heart of the menu',
  },
  Dessert: {
    accent: '#A2557A',
    tint: '#F6E4EC',
    glyph: '🍰',
    description: 'Sweet finishes to the evening',
  },
};
