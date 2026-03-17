import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/ui/icon';
import { ProgressRing } from '@/components/progress-ring';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import {
  MOCK_DAILY_NUTRITION,
  MOCK_TODAY_WORKOUT,
  MOCK_USER,
  MOCK_WEEKLY_CALORIES,
} from '@/constants/data';

export default function HomeScreen() {
  const progress = MOCK_DAILY_NUTRITION.consumed / MOCK_DAILY_NUTRITION.target;
  const greeting = 'Good morning';

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{MOCK_USER.name.slice(0, 2).toUpperCase()}</Text>
          </View>
          <View>
            <Text style={styles.greeting}>{greeting},</Text>
            <Text style={styles.userName}>{MOCK_USER.name}</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <Pressable onPress={() => router.push('/ai-chat')} style={({ pressed }) => pressed && { opacity: 0.8 }}>
            <Icon name="chat-bubble" size={22} color={Colors.text} />
          </Pressable>
          <Pressable onPress={() => {}} style={({ pressed }) => pressed && { opacity: 0.8 }}>
          <View style={styles.bellWrap}>
            <Icon name="notifications" size={24} color={Colors.text} />
            <View style={styles.bellDot} />
          </View>
        </Pressable>
        </View>
      </View>

      {/* Daily Summary Ring */}
      <View style={styles.ringSection}>
        <View style={styles.ringWrap}>
          <ProgressRing progress={Math.min(progress, 1)} />
          <View style={styles.ringCenter}>
            <Text style={styles.calorieValue}>
              {MOCK_DAILY_NUTRITION.consumed.toLocaleString()}
            </Text>
            <Text style={styles.calorieTarget}>
              / {MOCK_DAILY_NUTRITION.target.toLocaleString()} kcal
            </Text>
          </View>
        </View>
        <View style={styles.macroRow}>
          <View style={[styles.macroPill, { borderLeftColor: Colors.protein }]}>
            <Text style={styles.macroLabel}>PRO</Text>
            <Text style={styles.macroValue}>
              {MOCK_DAILY_NUTRITION.protein.current}/{MOCK_DAILY_NUTRITION.protein.target}g
            </Text>
          </View>
          <View style={[styles.macroPill, { borderLeftColor: Colors.carbs }]}>
            <Text style={styles.macroLabel}>CARB</Text>
            <Text style={styles.macroValue}>
              {MOCK_DAILY_NUTRITION.carbs.current}/{MOCK_DAILY_NUTRITION.carbs.target}g
            </Text>
          </View>
          <View style={[styles.macroPill, { borderLeftColor: Colors.fat }]}>
            <Text style={styles.macroLabel}>FAT</Text>
            <Text style={styles.macroValue}>
              {MOCK_DAILY_NUTRITION.fat.current}/{MOCK_DAILY_NUTRITION.fat.target}g
            </Text>
          </View>
        </View>
      </View>

      {/* Streak Banner */}
      <Pressable style={({ pressed }) => [styles.streakCard, pressed && { opacity: 0.9 }]}>
        <View style={styles.streakRow}>
          <Icon name="local-fire-department" size={24} color={Colors.accent} />
          <Text style={styles.streakText}>{MOCK_USER.streak}-day streak</Text>
          <Text style={styles.viewHistory}>View History</Text>
        </View>
        <View style={styles.heatmap}>
          {[1, 1, 0.8, 1, 1, 0.6, 1].map((v, i) => (
            <View
              key={i}
              style={[
                styles.heatDot,
                { backgroundColor: v > 0.5 ? Colors.accent : Colors.card, opacity: v },
              ]}
            />
          ))}
        </View>
      </Pressable>

      {/* Quick Log Buttons */}
      <View style={styles.quickRow}>
        <Pressable
          style={({ pressed }) => [styles.quickBtn, pressed && { transform: [{ scale: 0.95 }] }]}
          onPress={() => router.push('/(tabs)/nutrition')}>
          <Icon name="restaurant" size={24} color={Colors.text} />
          <Text style={styles.quickLabel}>Log Meal</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.quickBtn, pressed && { transform: [{ scale: 0.95 }] }]}
          onPress={() => router.push('/(tabs)/workout')}>
          <Icon name="fitness-center" size={24} color={Colors.text} />
          <Text style={styles.quickLabel}>Workout</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.quickBtn, pressed && { transform: [{ scale: 0.95 }] }]}
          onPress={() => {}}>
          <Icon name="cup-water" size={24} color={Colors.text} community />
          <Text style={styles.quickLabel}>Add Water</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.quickBtn, pressed && { transform: [{ scale: 0.95 }] }]}
          onPress={() => router.push('/scan')}>
          <Icon name="qr-code-scanner" size={24} color={Colors.text} />
          <Text style={styles.quickLabel}>Scan Label</Text>
        </Pressable>
      </View>

      {/* Today's Workout */}
      <View style={styles.workoutCard}>
        <Text style={styles.workoutTitle}>Today&apos;s Workout</Text>
        <Text style={styles.workoutName}>{MOCK_TODAY_WORKOUT.name}</Text>
        <Text style={styles.workoutMuscle}>{MOCK_TODAY_WORKOUT.muscleGroup}</Text>
        <View style={styles.workoutMeta}>
          <Text style={styles.workoutDuration}>{MOCK_TODAY_WORKOUT.duration} min</Text>
        </View>
        <View style={styles.progressBarWrap}>
          <View style={[styles.progressBar, { width: `${(MOCK_TODAY_WORKOUT.progress / MOCK_TODAY_WORKOUT.total) * 100}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {MOCK_TODAY_WORKOUT.progress}/{MOCK_TODAY_WORKOUT.total} exercises
        </Text>
        <Pressable
          style={({ pressed }) => [styles.continueBtn, pressed && { transform: [{ scale: 0.95 }] }]}
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}>
          <Text style={styles.continueBtnText}>Continue Workout</Text>
        </Pressable>
      </View>

      {/* Weekly Calorie Chart */}
      <View style={styles.weeklyCard}>
        <Text style={styles.weeklyTitle}>Weekly Calorie Intake</Text>
        <View style={styles.weeklyRow}>
          {MOCK_WEEKLY_CALORIES.map((d, i) => (
            <View key={d.day} style={styles.weeklyCol}>
              <View
                style={[
                  styles.weeklyBar,
                  {
                    height: d.value ? Math.max(20, (d.value / 2400) * 80) : 20,
                    backgroundColor: i === 5 ? Colors.accent : Colors.card,
                  },
                ]}
              />
              <Text style={[styles.weeklyLabel, i === 5 && styles.weeklyLabelActive]}>{d.day}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: 56,
    paddingBottom: Spacing.lg,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontFamily: Fonts.display,
    fontSize: 14,
    color: Colors.accent,
  },
  greeting: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  userName: {
    fontFamily: Fonts.display,
    fontSize: 20,
    color: Colors.text,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  bellWrap: {
    position: 'relative',
  },
  bellDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.warning,
  },
  ringSection: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  ringWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringCenter: {
    position: 'absolute',
    alignItems: 'center',
  },
  calorieValue: {
    fontFamily: Fonts.display,
    fontSize: 36,
    color: Colors.text,
  },
  calorieTarget: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  macroRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  macroPill: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: Colors.protein,
  },
  macroLabel: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 10,
    color: Colors.textSecondary,
  },
  macroValue: {
    fontFamily: Fonts.display,
    fontSize: 12,
    color: Colors.text,
  },
  streakCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  streakText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 16,
    color: Colors.text,
    flex: 1,
  },
  viewHistory: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.accent,
  },
  heatmap: {
    flexDirection: 'row',
    gap: 4,
    marginTop: Spacing.sm,
  },
  heatDot: {
    width: 24,
    height: 24,
    borderRadius: 4,
  },
  quickRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  quickBtn: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quickLabel: {
    fontFamily: Fonts.body,
    fontSize: 11,
    color: Colors.text,
  },
  workoutCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  workoutTitle: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  workoutName: {
    fontFamily: Fonts.display,
    fontSize: 24,
    color: Colors.text,
  },
  workoutMuscle: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  workoutMeta: {
    marginTop: Spacing.sm,
  },
  workoutDuration: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textMuted,
  },
  progressBarWrap: {
    height: 6,
    backgroundColor: Colors.surface,
    borderRadius: 3,
    marginTop: Spacing.md,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 3,
  },
  progressText: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  continueBtn: {
    backgroundColor: Colors.accent,
    paddingVertical: 14,
    borderRadius: Radius.lg,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  continueBtnText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 16,
    color: Colors.background,
  },
  weeklyCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  weeklyTitle: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  weeklyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  weeklyCol: {
    alignItems: 'center',
    flex: 1,
  },
  weeklyBar: {
    width: 20,
    borderRadius: 4,
    minHeight: 20,
    marginBottom: 4,
  },
  weeklyLabel: {
    fontFamily: Fonts.body,
    fontSize: 10,
    color: Colors.textMuted,
  },
  weeklyLabelActive: {
    color: Colors.accent,
    fontFamily: Fonts.bodyBold,
  },
});
