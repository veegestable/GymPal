import { BebasNeue_400Regular, useFonts } from '@expo-google-fonts/bebas-neue';
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
  useFonts as useDMSans,
} from '@expo-google-fonts/dm-sans';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsReady, setFontsReady] = useState(false);
  const [bebasLoaded, bebasError] = useFonts({ BebasNeue_400Regular });
  const [dmLoaded, dmError] = useDMSans({ DMSans_400Regular, DMSans_500Medium, DMSans_700Bold });

  useEffect(() => {
    const timer = setTimeout(() => setFontsReady(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if ((bebasLoaded && dmLoaded) || fontsReady || bebasError || dmError) {
      await SplashScreen.hideAsync();
    }
  }, [bebasLoaded, dmLoaded, fontsReady, bebasError, dmError]);

  const ready = (bebasLoaded && dmLoaded) || fontsReady || bebasError || dmError;

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#0D0D0D' }} onLayout={onLayoutRootView}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0D0D0D' },
          animation: 'slide_from_right',
        }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(onboarding)" options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen name="scan" options={{ presentation: 'modal' }} />
        <Stack.Screen name="ai-chat" />
        <Stack.Screen name="schedule" />
        <Stack.Screen name="routine-detail" />
        <Stack.Screen name="add-session" options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style="light" />
    </View>
  );
}
