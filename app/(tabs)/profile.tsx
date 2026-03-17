import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { MOCK_USER } from '@/constants/data';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{MOCK_USER.name.slice(0, 2).toUpperCase()}</Text>
          </View>
          <View style={styles.proBadge}>
            <Text style={styles.proText}>PRO</Text>
          </View>
        </View>
        <Text style={styles.userName}>{MOCK_USER.name.toUpperCase()}</Text>
        <View style={styles.goalBadge}>
          <Text style={styles.goalText}>{MOCK_USER.goal.toUpperCase()}</Text>
        </View>
        <Text style={styles.editLink}>Edit Profile</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Workouts</Text>
            <Text style={styles.statValue}>{MOCK_USER.totalWorkouts}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Avg Calories</Text>
            <Text style={styles.statValue}>{MOCK_USER.avgCalories.toLocaleString()}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Streak</Text>
            <Text style={styles.statValue}>{MOCK_USER.streak}</Text>
            <Icon name="local-fire-department" size={16} color={Colors.accent} />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PERSONAL GOALS</Text>
        <View style={styles.row}>
          <Icon name="local-fire-department" size={20} color={Colors.amber} />
          <Text style={styles.rowLabel}>Daily Calorie Target</Text>
          <Text style={styles.rowValue}>{MOCK_USER.dailyCalorieTarget} kcal</Text>
        </View>
        <View style={styles.row}>
          <Icon name="restaurant" size={20} color={Colors.textMuted} />
          <Text style={styles.rowLabel}>Macro Split</Text>
          <Text style={styles.rowValueMuted}>40/30/30</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>NOTIFICATIONS</Text>
        <View style={styles.row}>
          <Icon name="notifications" size={20} color={Colors.amber} />
          <Text style={styles.rowLabel}>Workout Reminders</Text>
          <Switch value={true} trackColor={{ false: Colors.card, true: Colors.accent }} thumbColor={Colors.text} />
        </View>
        <View style={styles.row}>
          <Icon name="restaurant" size={20} color={Colors.textMuted} />
          <Text style={styles.rowLabel}>Meal Logging Alerts</Text>
          <Switch value={false} trackColor={{ false: Colors.card, true: Colors.accent }} thumbColor={Colors.text} />
        </View>
        <View style={styles.row}>
          <Icon name="cup-water" size={20} color={Colors.nutrition} community />
          <Text style={styles.rowLabel}>Water Reminders</Text>
          <Switch value={false} trackColor={{ false: Colors.card, true: Colors.accent }} thumbColor={Colors.text} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>APP PREFERENCES</Text>
        <View style={styles.row}>
          <Icon name="weather-night" size={20} color={Colors.amber} community />
          <Text style={styles.rowLabel}>Dark Mode</Text>
          <Text style={styles.rowValue}>ALWAYS ON</Text>
        </View>
        <View style={styles.row}>
          <Icon name="ruler" size={20} color={Colors.textMuted} community />
          <Text style={styles.rowLabel}>Units</Text>
          <Text style={styles.rowValueMuted}>Metric (kg, cm)</Text>
        </View>
        <View style={styles.row}>
          <Icon name="translate" size={20} color={Colors.textMuted} />
          <Text style={styles.rowLabel}>Language</Text>
          <Text style={styles.rowValueMuted}>English</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ACCOUNT</Text>
        <View style={styles.row}>
          <Icon name="diamond-stone" size={20} color={Colors.accent} community />
          <Text style={styles.rowLabel}>Subscription</Text>
          <View style={styles.proBadgeSmall}>
            <Text style={styles.proText}>PRO</Text>
          </View>
        </View>
        <Pressable style={styles.row} onPress={() => {}}>
          <Icon name="lock" size={20} color={Colors.textMuted} />
          <Text style={styles.rowLabel}>Privacy Settings</Text>
          <Icon name="chevron-right" size={20} color={Colors.textMuted} />
        </Pressable>
        <Pressable style={styles.row} onPress={() => {}}>
          <Icon name="help-circle-outline" size={20} color={Colors.textMuted} community />
          <Text style={styles.rowLabel}>Help</Text>
          <Icon name="chevron-right" size={20} color={Colors.textMuted} />
        </Pressable>
        <Pressable style={styles.row} onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}>
          <Icon name="logout" size={20} color={Colors.warning} />
          <Text style={[styles.rowLabel, { color: Colors.warning }]}>Log Out</Text>
        </Pressable>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    alignItems: 'center',
    paddingTop: 56,
    paddingBottom: Spacing.xl,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.card,
    borderWidth: 3,
    borderColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontFamily: Fonts.display,
    fontSize: 28,
    color: Colors.accent,
  },
  proBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  proText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 10,
    color: Colors.background,
  },
  proBadgeSmall: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Radius.sm,
  },
  userName: {
    fontFamily: Fonts.display,
    fontSize: 24,
    color: Colors.text,
    marginTop: Spacing.md,
  },
  goalBadge: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: Radius.full,
    marginTop: Spacing.sm,
  },
  goalText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    color: Colors.background,
  },
  editLink: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statLabel: {
    fontFamily: Fonts.body,
    fontSize: 10,
    color: Colors.textSecondary,
  },
  statValue: {
    fontFamily: Fonts.display,
    fontSize: 20,
    color: Colors.accent,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  rowLabel: {
    flex: 1,
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.text,
  },
  rowValue: {
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    color: Colors.accent,
  },
  rowValueMuted: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textMuted,
  },
});
