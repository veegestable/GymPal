import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { MOCK_SCHEDULE } from '@/constants/data';

const DAYS = ['Mon 12', 'Tue 13', 'Wed 14', 'Thu 15', 'Fri 16'];

export default function ScheduleScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => pressed && { opacity: 0.8 }}>
          <Icon name="arrow-back" size={24} color={Colors.text} />
        </Pressable>
        <Text style={styles.title}>Gym Schedule</Text>
        <Text style={styles.today}>Today</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.calendar}>
        {DAYS.map((d, i) => (
          <Pressable
            key={d}
            style={[styles.dayCard, i === 2 && styles.dayCardActive]}
            onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
            <Text style={[styles.dayText, i === 2 && styles.dayTextActive]}>{d}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>UPCOMING REMINDERS</Text>
        <View style={styles.reminderCard}>
          <View style={styles.reminderIcon}>
            <Icon name="notifications" size={24} color={Colors.accent} />
          </View>
          <View style={styles.reminderContent}>
            <Text style={styles.reminderTitle}>Leg Day starting in 15m</Text>
            <Text style={styles.reminderSub}>Prepare your pre-workout</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>TODAY&apos;S SESSIONS</Text>
        {MOCK_SCHEDULE.map((s) => (
          <View key={s.id} style={styles.sessionCard}>
            <Icon name="fitness-center" size={28} color={Colors.accent} />
            <View style={styles.sessionInfo}>
              <Text style={styles.sessionName}>{s.workoutName}</Text>
              <Text style={styles.sessionTime}>
                {s.time} • {s.duration} min
              </Text>
            </View>
            <Pressable
              style={[styles.toggle, s.reminder && styles.toggleOn]}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
              {s.reminder && <Icon name="check" size={16} color={Colors.background} />}
            </Pressable>
          </View>
        ))}
      </ScrollView>

      <Pressable
        style={({ pressed }) => [styles.fab, pressed && { transform: [{ scale: 0.95 }] }]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          router.push('/add-session');
        }}>
        <Icon name="add" size={28} color={Colors.background} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: 56,
    paddingBottom: Spacing.md,
  },
  title: {
    flex: 1,
    fontFamily: Fonts.display,
    fontSize: 24,
    color: Colors.text,
  },
  today: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.accent,
  },
  calendar: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    flexGrow: 0,
  },
  dayCard: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    backgroundColor: Colors.card,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayCardActive: {
    backgroundColor: Colors.accent,
  },
  dayText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.text,
  },
  dayTextActive: {
    color: Colors.background,
    fontFamily: Fonts.bodyBold,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  reminderCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  reminderIcon: {
    marginRight: Spacing.md,
  },
  reminderContent: {
    flex: 1,
  },
  reminderTitle: {
    fontFamily: Fonts.bodyBold,
    fontSize: 16,
    color: Colors.text,
  },
  reminderSub: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  sessionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sessionInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  sessionName: {
    fontFamily: Fonts.bodyBold,
    fontSize: 16,
    color: Colors.text,
  },
  sessionTime: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  toggle: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleOn: {
    backgroundColor: Colors.accent,
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
