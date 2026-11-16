import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { colors, radius, shadows, spacing, typography } from '../../theme';

// Reference: React — useContext (https://react.dev/reference/react/useContext)
// Reference: React — useEffect (https://react.dev/reference/react/useEffect)

export type ToastVariant = 'success' | 'error' | 'info';

interface ToastState {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/** Access the app-wide toast queue. */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used inside a ToastProvider');
  }
  return context;
}

const accents: Record<ToastVariant, { bar: string; glyph: string }> = {
  success: { bar: colors.success, glyph: '✓' },
  error: { bar: colors.danger, glyph: '!' },
  info: { bar: colors.accent, glyph: 'i' },
};

/**
 * Lightweight toast provider. Success and error feedback slides in above the
 * tab bar and disappears after a moment, without blocking the interface.
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(14)).current;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string, variant: ToastVariant = 'success') => {
    setToast({ id: Date.now(), message, variant });
  }, []);

  useEffect(() => {
    if (!toast) return;

    opacity.setValue(0);
    translateY.setValue(14);
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 180, useNativeDriver: true }),
    ]).start();

    timer.current = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) setToast(null);
      });
    }, 2400);

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [toast, opacity, translateY]);

  const value = useMemo(() => ({ showToast }), [showToast]);
  const accent = toast ? accents[toast.variant] : accents.success;

  return (
    <ToastContext.Provider value={value}>
      <View style={styles.container}>{children}</View>
      {toast ? (
        <Animated.View
          pointerEvents="none"
          accessibilityLiveRegion="polite"
          testID="app-toast"
          style={[
            styles.toast,
            { opacity, transform: [{ translateY }] },
          ]}
        >
          <View style={[styles.glyphCircle, { backgroundColor: accent.bar }]}>
            <Text style={styles.glyph}>{accent.glyph}</Text>
          </View>
          <Text style={styles.message} numberOfLines={3}>
            {toast.message}
          </Text>
        </Animated.View>
      ) : null}
    </ToastContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  toast: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: 88,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.ink,
    borderRadius: radius.md,
    ...shadows.raised,
  },
  glyphCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyph: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  message: {
    ...typography.bodyStrong,
    color: colors.white,
    flex: 1,
  },
});
