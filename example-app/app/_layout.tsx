import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ToastProvider } from 'rn-anywhere-toast';
import 'react-native-reanimated';

import { NormalToastProvider } from '@/components/normal-toast';
import { PRIMARY_BLUE } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <ToastProvider
          config={{
            duration: 3000,
            topOffset: 58,
            success: {
              backgroundColor: 'rgba(0, 122, 255, 0.16)',
              textColor: PRIMARY_BLUE,
              iconColor: PRIMARY_BLUE,
              containerStyle: {
                borderRadius: 16,
                borderWidth: 1,
                borderColor: 'rgba(0, 122, 255, 0.28)',
              },
              textStyle: {
                fontWeight: '700',
              },
            },
          }}
        >
          <NormalToastProvider>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen
                name="package-modal"
                options={{
                  presentation: 'transparentModal',
                  headerShown: false,
                  sheetAllowedDetents: [0.68, 0.9],
                  sheetGrabberVisible: true,
                  contentStyle: { backgroundColor: 'transparent' },
                }}
              />
              <Stack.Screen
                name="normal-modal"
                options={{
                  presentation: 'formSheet',
                  headerShown: false,
                  sheetAllowedDetents: [0.68, 0.9],
                  sheetGrabberVisible: true,
                  contentStyle: { backgroundColor: 'transparent' },
                }}
              />
            </Stack>
            <StatusBar style="auto" />
          </NormalToastProvider>
        </ToastProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
