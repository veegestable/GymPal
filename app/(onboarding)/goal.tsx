import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';

const ONBOARDING_KEY = '@gympal_onboarding_done';

const GOALS = [
  { id: 'lose', title: 'Lose Weight', desc: 'Calorie deficit, fat loss', icon: 'trending-down', calories: 1800 },
  { id: 'muscle', title: 'Build Muscle', desc: 'Surplus, strength gains', icon: 'dumbbell', calories: 2400 },
  { id: 'maintain', title: 'Maintain & Tone', desc: 'Balance, definition', icon: 'scale-bathroom', calories: 2200 },
  { id: 'endurance', title: 'Improve Endurance', desc: 'Cardio, stamina', icon: 'run', calories: 2300 },
];

export default function GoalSelectionScreen() {
  const [selected, setSelected] = useState<string>('muscle');
  const [calories, setCalories] = useState(2400);

  const handleSelect = (id: string, cal: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelected(id);
    setCalories(cal);
  };

  const handleFinish = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    await AsyncStorage.setItem('@gympal_goal', selected);
    await AsyncStorage.setItem('@gympal_calories', String(calories));
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <View style={styles.progressDots}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={[styles.dot, styles.dotActive]} />
        <View style={[styles.dot, styles.dotActive]} />
      </View>
      <Text style={styles.title}>Choose Your Goal</Text>
      <Text style={styles.subtitle}>3 of 3</Text>

      <ScrollView style={styles.grid} showsVerticalScrollIndicator={false}>
        <View style={styles.gridRow}>
          {GOALS.slice(0, 2).map((g) => (
            <Pressable
              key={g.id}
              onPress={() => handleSelect(g.id, g.calories)}
              style={({ pressed }) => [
                styles.goalCard,
                selected === g.id && styles.goalCardActive,
                pressed && { transform: [{ scale: 0.95 }] },
              ]}>
              <Icon name={g.icon as any} size={32} color={selected === g.id ? Colors.background : Colors.accent} community />
              <Text style={[styles.goalTitle, selected === g.id && styles.goalTitleActive]}>{g.title}</Text>
              <Text style={[styles.goalDesc, selected === g.id && styles.goalDescActive]}>{g.desc}</Text>
              {selected === g.id && (
                <View style={styles.checkmark}>
                  <Icon name="check" size={16} color={Colors.background} community />
                </View>
              )}
            </Pressable>
          ))}
        </View>
        <View style={styles.gridRow}>
          {GOALS.slice(2, 4).map((g) => (
            <Pressable
              key={g.id}
              onPress={() => handleSelect(g.id, g.calories)}
              style={({ pressed }) => [
                styles.goalCard,
                selected === g.id && styles.goalCardActive,
                pressed && { transform: [{ scale: 0.95 }] },
              ]}>
              <Icon name={g.icon as any} size={32} color={selected === g.id ? Colors.background : Colors.accent} community />
              <Text style={[styles.goalTitle, selected === g.id && styles.goalTitleActive]}>{g.title}</Text>
              <Text style={[styles.goalDesc, selected === g.id && styles.goalDescActive]}>{g.desc}</Text>
              {selected === g.id && (
                <View style={styles.checkmark}>
                  <Icon name="check" size={16} color={Colors.background} community />
                </View>
              )}
            </Pressable>
          ))}
        </View>

        <View style={styles.calorieCard}>
          <Text style={styles.calorieLabel}>Daily Calorie Target</Text>
          <View style={styles.calorieRow}>
            <Text style={styles.calorieValue}>{calories.toLocaleString()}</Text>
            <Text style={styles.calorieUnit}>kcal</Text>
          </View>
          <Pressable onPress={() => {}}>
            <Text style={styles.adjustLink}>Adjust</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && { transform: [{ scale: 0.95 }] }]}
        onPress={handleFinish}>
        <Text style={styles.buttonText}>Get Started</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.lg,
    paddingTop: 60,
  },
  progressDots: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.card,
  },
  dotActive: {
    backgroundColor: Colors.accent,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 28,
    color: Colors.text,
  },
  subtitle: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 4,
  },
  grid: {
    flex: 1,
    marginTop: Spacing.xl,
  },
  gridRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  goalCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  goalCardActive: {
    borderColor: Colors.accent,
    backgroundColor: Colors.accent,
  },
  goalTitle: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.text,
    marginTop: 12,
  },
  goalTitleActive: {
    color: Colors.background,
  },
  goalDesc: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  goalDescActive: {
    color: 'rgba(0,0,0,0.7)',
  },
  checkmark: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  calorieCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginTop: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  calorieLabel: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  calorieRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  calorieValue: {
    fontFamily: Fonts.display,
    fontSize: 36,
    color: Colors.accent,
  },
  calorieUnit: {
    fontFamily: Fonts.body,
    fontSize: 16,
    color: Colors.textSecondary,
  },
  adjustLink: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.accent,
    marginTop: 8,
  },
  button: {
    backgroundColor: Colors.accent,
    paddingVertical: 18,
    borderRadius: Radius.lg,
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  buttonText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 16,
    color: Colors.background,
  },
});
