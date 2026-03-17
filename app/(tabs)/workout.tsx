import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { MOCK_ROUTINES } from '@/constants/data';

const DIFF_COLORS: Record<string, string> = {
  Beginner: Colors.nutrition,
  Intermediate: Colors.accent,
  Advanced: Colors.amber,
  Expert: Colors.warning,
};

export default function WorkoutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Routines</Text>
        <View style={styles.headerActions}>
          <Pressable onPress={() => router.push('/schedule')} style={styles.iconBtn}>
            <Icon name="schedule" size={24} color={Colors.text} />
          </Pressable>
          <Pressable
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
          style={({ pressed }) => [styles.addBtn, pressed && { transform: [{ scale: 0.95 }] }]}>
            <Icon name="add" size={24} color={Colors.background} />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.list}>
        {MOCK_ROUTINES.map((r) => (
          <Pressable
            key={r.id}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push(`/routine-detail?id=${r.id}`);
            }}
            style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.99 }], opacity: 0.95 }]}>
            <Text style={styles.day}>{r.day.toUpperCase()}</Text>
            <Text style={styles.name}>{r.name}</Text>
            <Text style={styles.muscles}>({r.muscles})</Text>
            <View style={styles.meta}>
              <View style={styles.metaItem}>
                <Icon name="fitness-center" size={14} color={Colors.textMuted} />
                <Text style={styles.metaText}>{r.sets} Sets</Text>
              </View>
              <View style={styles.metaItem}>
                <Icon name="schedule" size={14} color={Colors.textMuted} />
                <Text style={styles.metaText}>{r.duration} min</Text>
              </View>
            </View>
            <View style={[styles.badge, { backgroundColor: DIFF_COLORS[r.difficulty] || Colors.accent }]}>
              <Text style={styles.badgeText}>{r.difficulty.toUpperCase()}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: 56,
    paddingBottom: Spacing.lg,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 28,
    color: Colors.text,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    padding: 8,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    paddingHorizontal: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  day: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textMuted,
  },
  name: {
    fontFamily: Fonts.display,
    fontSize: 22,
    color: Colors.text,
  },
  muscles: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  meta: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginTop: Spacing.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textMuted,
  },
  badge: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.sm,
  },
  badgeText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 10,
    color: Colors.background,
  },
});
