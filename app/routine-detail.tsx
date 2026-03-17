import { useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { MOCK_ROUTINES } from '@/constants/data';

export default function RoutineDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const routine = MOCK_ROUTINES.find((r) => r.id === id) ?? MOCK_ROUTINES[0];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => pressed && { opacity: 0.8 }}>
          <Icon name="arrow-back" size={24} color={Colors.text} />
        </Pressable>
        <Text style={styles.title} numberOfLines={1}>
          {routine.name}
        </Text>
      </View>

      <View style={styles.metaBar}>
        <Text style={styles.metaText}>{routine.sets} sets</Text>
        <Text style={styles.metaText}>~{routine.duration} min</Text>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {routine.exercises.map((e) => (
          <View key={e.id} style={styles.exerciseRow}>
            <Icon name="fitness-center" size={24} color={Colors.accent} />
            <View style={styles.exerciseInfo}>
              <Text style={styles.exerciseName}>{e.name}</Text>
              <Text style={styles.exerciseSets}>
                {e.sets} x {e.reps} • {e.rest}s rest
              </Text>
            </View>
            <Pressable
              style={styles.viewGuide}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
              <Text style={styles.viewGuideText}>View Guide</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>

      <Pressable
        style={({ pressed }) => [styles.startBtn, pressed && { transform: [{ scale: 0.98 }] }]}
        onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}>
        <Text style={styles.startBtnText}>Start Workout</Text>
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
    marginLeft: Spacing.md,
  },
  metaBar: {
    flexDirection: 'row',
    gap: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  metaText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  list: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  exerciseInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  exerciseName: {
    fontFamily: Fonts.bodyBold,
    fontSize: 16,
    color: Colors.text,
  },
  exerciseSets: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  viewGuide: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors.accent,
    borderRadius: Radius.md,
  },
  viewGuideText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    color: Colors.accent,
  },
  startBtn: {
    margin: Spacing.lg,
    paddingVertical: 18,
    backgroundColor: Colors.accent,
    borderRadius: Radius.lg,
    alignItems: 'center',
  },
  startBtnText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 16,
    color: Colors.background,
  },
});
