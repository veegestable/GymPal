import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Fonts, Radius } from '@/constants/theme';

const ONBOARDING_KEY = '@gympal_onboarding_done';

export default function SplashScreen() {
  const handleGetStarted = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/(onboarding)/profile');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.wordmark}>GYMPAL</Text>
      <Text style={styles.tagline}>TRAIN SMARTER. EAT BETTER.</Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && { transform: [{ scale: 0.95 }] }]}
        onPress={handleGetStarted}>
        <Text style={styles.buttonText}>Get Started</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  wordmark: {
    fontFamily: Fonts.display,
    fontSize: 48,
    color: Colors.text,
    letterSpacing: 4,
  },
  tagline: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.accent,
    letterSpacing: 2,
    marginTop: 12,
  },
  button: {
    position: 'absolute',
    bottom: 48,
    left: 24,
    right: 24,
    backgroundColor: Colors.accent,
    paddingVertical: 18,
    borderRadius: Radius.lg,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 16,
    color: Colors.background,
  },
});
