import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { MOCK_CHAT_PROMPTS, MOCK_DAILY_NUTRITION } from '@/constants/data';

export default function AIChatScreen() {
  const [input, setInput] = useState('');

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => pressed && { opacity: 0.8 }}>
          <Icon name="arrow-back" size={24} color={Colors.text} />
        </Pressable>
        <View style={styles.headerCenter}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>GP</Text>
          </View>
          <View>
            <Text style={styles.headerTitle}>GymPal AI</Text>
            <Text style={styles.headerSubtitle}>Online</Text>
          </View>
        </View>
        <Pressable onPress={() => {}}>
          <Icon name="more-vert" size={24} color={Colors.text} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.chat}
        contentContainerStyle={styles.chatContent}
        keyboardShouldPersistTaps="handled">
        <View style={styles.msgRow}>
          <View style={styles.avatarSmall}>
            <Text style={styles.avatarTextSmall}>GP</Text>
          </View>
          <View style={styles.aiBubble}>
            <Text style={styles.msgText}>
              Hey there! Ready to crush your goals today? I can help you with your macros or plan
              your next session. What&apos;s on your mind?
            </Text>
          </View>
        </View>

        <View style={[styles.msgRow, styles.msgRowRight]}>
          <View style={styles.userBubble}>
            <Text style={styles.userMsgText}>Can you suggest a quick leg day finisher?</Text>
          </View>
        </View>

        <View style={styles.msgRow}>
          <View style={styles.avatarSmall}>
            <Text style={styles.avatarTextSmall}>GP</Text>
          </View>
          <View style={styles.macroCard}>
            <Text style={styles.macroCardTitle}>Current Macro Intake</Text>
            <View style={styles.macroRow}>
              <Text style={styles.macroItem}>Protein</Text>
              <Text style={styles.macroValue}>{MOCK_DAILY_NUTRITION.protein.current}g</Text>
            </View>
            <View style={styles.macroRow}>
              <Text style={styles.macroItem}>Carbs</Text>
              <Text style={styles.macroValue}>{MOCK_DAILY_NUTRITION.carbs.current}g</Text>
            </View>
            <View style={styles.macroRow}>
              <Text style={styles.macroItem}>Fats</Text>
              <Text style={styles.macroValue}>{MOCK_DAILY_NUTRITION.fat.current}g</Text>
            </View>
          </View>
        </View>

        <View style={styles.msgRow}>
          <View style={styles.avatarSmall}>
            <Text style={styles.avatarTextSmall}>GP</Text>
          </View>
          <View style={styles.workoutCard}>
            <Text style={styles.workoutCardTitle}>Leg Finisher Circuit</Text>
            <Text style={styles.workoutCardSub}>3 Rounds | No rest between exercises</Text>
            <View style={styles.exerciseRow}>
              <Text style={styles.exerciseName}>Goblet Squats</Text>
              <Text style={styles.exerciseReps}>20 Reps</Text>
            </View>
            <View style={styles.exerciseRow}>
              <Text style={styles.exerciseName}>Walking Lunges</Text>
              <Text style={styles.exerciseReps}>30 Steps</Text>
            </View>
            <View style={styles.exerciseRow}>
              <Text style={styles.exerciseName}>Jump Squats</Text>
              <Text style={styles.exerciseReps}>Max Reps</Text>
            </View>
            <Pressable
              style={({ pressed }) => [styles.saveBtn, pressed && { opacity: 0.9 }]}
              onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
              <Text style={styles.saveBtnText}>Save to Routines</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <View style={styles.chipsWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {MOCK_CHAT_PROMPTS.map((p) => (
            <Pressable
              key={p}
              style={({ pressed }) => [styles.chip, pressed && { opacity: 0.8 }]}
              onPress={() => setInput(p)}>
              <Text style={styles.chipText}>{p}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder="Message GymPal..."
          placeholderTextColor={Colors.textMuted}
          value={input}
          onChangeText={setInput}
        />
        <Pressable onPress={() => {}}>
          <Icon name="camera-alt" size={22} color={Colors.textMuted} />
        </Pressable>
        <Pressable onPress={() => {}}>
          <Icon name="mic" size={22} color={Colors.textMuted} />
        </Pressable>
        <Pressable
          style={styles.sendBtn}
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
          <Icon name="send" size={20} color={Colors.background} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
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
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    color: Colors.accent,
  },
  headerTitle: {
    fontFamily: Fonts.display,
    fontSize: 18,
    color: Colors.text,
  },
  headerSubtitle: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  chat: { flex: 1 },
  chatContent: { padding: Spacing.lg, paddingBottom: Spacing.xl },
  msgRow: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  msgRowRight: {
    justifyContent: 'flex-end',
  },
  avatarSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarTextSmall: {
    fontFamily: Fonts.bodyBold,
    fontSize: 10,
    color: Colors.accent,
  },
  aiBubble: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  msgText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.text,
  },
  userBubble: {
    backgroundColor: Colors.accent,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    maxWidth: '80%',
  },
  userMsgText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.background,
  },
  macroCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  macroCardTitle: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  macroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  macroItem: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  macroValue: {
    fontFamily: Fonts.display,
    fontSize: 14,
    color: Colors.accent,
  },
  workoutCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  workoutCardTitle: {
    fontFamily: Fonts.display,
    fontSize: 16,
    color: Colors.text,
  },
  workoutCardSub: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  exerciseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  exerciseName: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.text,
  },
  exerciseReps: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.accent,
  },
  saveBtn: {
    marginTop: Spacing.sm,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.accent,
    borderRadius: Radius.md,
  },
  saveBtnText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    color: Colors.accent,
  },
  chipsWrap: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  chips: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: Colors.card,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipText: {
    fontFamily: Fonts.body,
    fontSize: 13,
    color: Colors.text,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.lg,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    fontFamily: Fonts.body,
    fontSize: 16,
    color: Colors.text,
    paddingVertical: 8,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
