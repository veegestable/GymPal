import AsyncStorage from '@react-native-async-storage/async-storage';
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

const ONBOARDING_KEY = '@gympal_onboarding_done';

export default function ProfileSetupScreen() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');

  const toggleUnit = () => {
    setWeightUnit((u) => (u === 'kg' ? 'lbs' : 'kg'));
  };

  const handleNext = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await AsyncStorage.setItem('@gympal_profile', JSON.stringify({
      name: name || 'Alex',
      age: age || '28',
      weight: weight || '75',
      height: height || '178',
      gender,
      weightUnit,
    }));
    router.push('/(onboarding)/goal');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>
      <View style={styles.progressDots}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
      <Text style={styles.title}>Profile Setup</Text>
      <Text style={styles.subtitle}>1 of 3</Text>

      <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor={Colors.textMuted}
            value={name}
            onChangeText={setName}
          />
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Age</Text>
          <TextInput
            style={styles.input}
            placeholder="25"
            placeholderTextColor={Colors.textMuted}
            keyboardType="number-pad"
            value={age}
            onChangeText={setAge}
          />
        </View>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Weight</Text>
            <Pressable onPress={toggleUnit} style={styles.toggle}>
              <Text style={styles.toggleText}>{weightUnit}</Text>
              <Icon name="swap-horizontal" size={16} color={Colors.accent} community />
            </Pressable>
          </View>
          <TextInput
            style={styles.input}
            placeholder={weightUnit === 'kg' ? '70' : '154'}
            placeholderTextColor={Colors.textMuted}
            keyboardType="decimal-pad"
            value={weight}
            onChangeText={setWeight}
          />
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Height (cm)</Text>
          <TextInput
            style={styles.input}
            placeholder="175"
            placeholderTextColor={Colors.textMuted}
            keyboardType="number-pad"
            value={height}
            onChangeText={setHeight}
          />
        </View>
        <View style={styles.card}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderRow}>
            <Pressable
              onPress={() => setGender('male')}
              style={[styles.genderBtn, gender === 'male' && styles.genderBtnActive]}>
              <Text style={[styles.genderText, gender === 'male' && styles.genderTextActive]}>Male</Text>
            </Pressable>
            <Pressable
              onPress={() => setGender('female')}
              style={[styles.genderBtn, gender === 'female' && styles.genderBtnActive]}>
              <Text style={[styles.genderText, gender === 'female' && styles.genderTextActive]}>Female</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && { transform: [{ scale: 0.95 }] }]}
        onPress={handleNext}>
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>
    </KeyboardAvoidingView>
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
    width: 24,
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
  form: {
    flex: 1,
    marginTop: Spacing.xl,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  label: {
    fontFamily: Fonts.bodyMedium,
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  input: {
    fontFamily: Fonts.body,
    fontSize: 16,
    color: Colors.text,
    paddingVertical: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  toggleText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.accent,
  },
  genderRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  genderBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
  },
  genderBtnActive: {
    backgroundColor: Colors.accent,
  },
  genderText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  genderTextActive: {
    color: Colors.background,
    fontFamily: Fonts.bodyBold,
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
