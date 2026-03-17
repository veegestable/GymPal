import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';

export default function ScanScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => pressed && { opacity: 0.8 }}>
          <Icon name="arrow-back" size={24} color={Colors.text} />
        </Pressable>
        <Text style={styles.title}>SCAN NUTRITION LABEL</Text>
        <Icon name="bolt" size={24} color={Colors.accent} />
      </View>

      <View style={styles.cameraArea}>
        <View style={styles.bracketOverlay}>
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />
        </View>
        <View style={styles.instructionPill}>
          <Text style={styles.instructionText}>Align label within brackets</Text>
        </View>
        <Pressable style={styles.uploadLink}>
          <Text style={styles.uploadText}>or upload a photo</Text>
        </Pressable>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.productName}>OAT KING ENERGY BAR</Text>
        <View style={styles.verdictBadge}>
          <Icon name="check" size={14} color={Colors.background} />
          <Text style={styles.verdictText}>Good for your goal</Text>
        </View>

        <Text style={styles.sectionLabel}>AI ANALYSIS RESULT</Text>
        <View style={styles.macroGrid}>
          {[
            { label: 'CAL', value: '380' },
            { label: 'PRO', value: '12g', highlight: true },
            { label: 'CARB', value: '54g' },
            { label: 'FAT', value: '14g' },
            { label: 'FIBER', value: '6g' },
            { label: 'SUGAR', value: '18g' },
            { label: 'SODIUM', value: '0.2g' },
          ].map((m) => (
            <View key={m.label} style={styles.macroPill}>
              <Text style={styles.macroLabel}>{m.label}</Text>
              <Text style={[styles.macroValue, m.highlight && styles.macroHighlight]}>{m.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.recommendation}>
          <Text style={styles.recText}>
            High complex carb content makes this an excellent pre-workout fuel. Good protein-to-fiber
            ratio for sustained energy release.
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.primaryBtn, pressed && { transform: [{ scale: 0.95 }] }]}
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}>
          <Text style={styles.primaryBtnText}>Add to Today&apos;s Log</Text>
        </Pressable>
        <Pressable style={styles.ghostBtn}>
          <Text style={styles.ghostBtnText}>Save for Later</Text>
        </Pressable>
      </View>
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
  title: {
    fontFamily: Fonts.display,
    fontSize: 18,
    color: Colors.text,
    letterSpacing: 1,
  },
  cameraArea: {
    flex: 1,
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bracketOverlay: {
    position: 'absolute',
    width: '80%',
    height: 200,
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: Colors.accent,
    borderWidth: 3,
  },
  topLeft: { top: 20, left: 20, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 8 },
  topRight: { top: 20, right: 20, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 8 },
  bottomLeft: { bottom: 20, left: 20, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 8 },
  bottomRight: { bottom: 20, right: 20, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 8 },
  instructionPill: {
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    marginTop: 100,
  },
  instructionText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.text,
  },
  uploadLink: {
    marginTop: Spacing.lg,
  },
  uploadText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.accent,
  },
  resultCard: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: Radius.lg * 2,
    borderTopRightRadius: Radius.lg * 2,
    padding: Spacing.lg,
    paddingBottom: 40,
  },
  productName: {
    fontFamily: Fonts.display,
    fontSize: 20,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  verdictBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: Colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    gap: 6,
    marginBottom: Spacing.lg,
  },
  verdictText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    color: Colors.background,
  },
  sectionLabel: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  macroGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  macroPill: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radius.md,
    minWidth: 70,
  },
  macroLabel: {
    fontFamily: Fonts.body,
    fontSize: 10,
    color: Colors.textSecondary,
  },
  macroValue: {
    fontFamily: Fonts.display,
    fontSize: 18,
    color: Colors.text,
  },
  macroHighlight: {
    color: Colors.accent,
  },
  recommendation: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
    paddingLeft: Spacing.md,
    marginBottom: Spacing.lg,
  },
  recText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.text,
    lineHeight: 22,
  },
  primaryBtn: {
    backgroundColor: Colors.accent,
    paddingVertical: 16,
    borderRadius: Radius.lg,
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  primaryBtnText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 16,
    color: Colors.background,
  },
  ghostBtn: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  ghostBtnText: {
    fontFamily: Fonts.body,
    fontSize: 16,
    color: Colors.text,
  },
});
