import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';

export default function AddSessionScreen() {
  const [reminder, setReminder] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => pressed && { opacity: 0.8 }}>
          <Text style={styles.cancel}>Cancel</Text>
        </Pressable>
        <Text style={styles.title}>Add Session</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
        <View style={styles.field}>
          <Text style={styles.label}>Workout Type</Text>
          <View style={styles.dropdown}>
            <Text style={styles.dropdownText}>Leg Day</Text>
            <Icon name="expand-more" size={24} color={Colors.textMuted} />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Date</Text>
          <View style={styles.dropdown}>
            <Text style={styles.dropdownText}>Wed, Mar 14</Text>
            <Icon name="expand-more" size={24} color={Colors.textMuted} />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Time</Text>
          <View style={styles.dropdown}>
            <Text style={styles.dropdownText}>8:30 AM</Text>
            <Icon name="expand-more" size={24} color={Colors.textMuted} />
          </View>
        </View>

        <View style={styles.field}>
          <View style={styles.row}>
            <Text style={styles.label}>Reminder</Text>
            <Switch
              value={reminder}
              onValueChange={setReminder}
              trackColor={{ false: Colors.card, true: Colors.accent }}
              thumbColor={Colors.text}
            />
          </View>
          {reminder && (
            <View style={styles.options}>
              <Pressable style={styles.option}>
                <Text style={styles.optionText}>15 min before</Text>
              </Pressable>
              <Pressable style={[styles.option, styles.optionActive]}>
                <Text style={styles.optionTextActive}>30 min before</Text>
              </Pressable>
              <Pressable style={styles.option}>
                <Text style={styles.optionText}>1 hr before</Text>
              </Pressable>
            </View>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Repeat</Text>
          <View style={styles.options}>
            <Pressable style={styles.option}>
              <Text style={styles.optionText}>Daily</Text>
            </Pressable>
            <Pressable style={[styles.option, styles.optionActive]}>
              <Text style={styles.optionTextActive}>Weekly</Text>
            </Pressable>
            <Pressable style={styles.option}>
              <Text style={styles.optionText}>Custom</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <Pressable
        style={({ pressed }) => [styles.saveBtn, pressed && { transform: [{ scale: 0.98 }] }]}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          router.back();
        }}>
        <Text style={styles.saveBtnText}>Save</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: 56,
    paddingBottom: Spacing.md,
  },
  cancel: {
    fontFamily: Fonts.body,
    fontSize: 16,
    color: Colors.textSecondary,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 20,
    color: Colors.text,
  },
  form: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  field: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dropdownText: {
    fontFamily: Fonts.body,
    fontSize: 16,
    color: Colors.text,
  },
  options: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  optionActive: {
    borderColor: Colors.accent,
    backgroundColor: 'rgba(200,240,80,0.1)',
  },
  optionText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.text,
  },
  optionTextActive: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.accent,
  },
  saveBtn: {
    margin: Spacing.lg,
    paddingVertical: 18,
    backgroundColor: Colors.accent,
    borderRadius: Radius.lg,
    alignItems: 'center',
  },
  saveBtnText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 16,
    color: Colors.background,
  },
});
