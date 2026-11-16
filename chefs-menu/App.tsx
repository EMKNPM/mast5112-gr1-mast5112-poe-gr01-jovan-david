import { StatusBar } from 'expo-status-bar';
import { Platform, SafeAreaView, StatusBar as NativeStatusBar, StyleSheet, View } from 'react-native';

import { ToastProvider } from './src/components/ui/Toast';
import { useMenu } from './src/hooks/useMenu';
import { AppNavigator } from './src/navigation/AppNavigator';
import { colors } from './src/theme';

/**
 * Chef's Menu — an Expo application for managing a restaurant menu.
 * Works in Expo Go on Android (including BlueStacks) and in the browser.
 */
export default function App() {
  const menu = useMenu();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" backgroundColor={colors.background} />
      <SafeAreaView style={styles.safeArea}>
        <ToastProvider>
          <AppNavigator menu={menu} />
        </ToastProvider>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? NativeStatusBar.currentHeight ?? 0 : 0,
  },
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
