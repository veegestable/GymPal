import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { MOCK_DAILY_NUTRITION, MOCK_MEALS, MOCK_WATER } from '@/constants/data';

type Tab = 'Today' | 'Weekly' | 'Monthly';

export default function NutritionScreen() {
  const [tab, setTab] = useState<Tab>('Today');
  const total = MOCK_DAILY_NUTRITION.protein.current + MOCK_DAILY_NUTRITION.carbs.current + MOCK_DAILY_NUTRITION.fat.current;
  const proPct = total ? (MOCK_DAILY_NUTRITION.protein.current / total) * 100 : 33;
  const carbPct = total ? (MOCK_DAILY_NUTRITION.carbs.current / total) * 100 : 33;
  const fatPct = total ? (MOCK_DAILY_NUTRITION.fat.current / total) * 100 : 34;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nutrition</Text>
      </View>

      <View style={styles.tabRow}>
        {(['Today', 'Weekly', 'Monthly'] as Tab[]).map((t) => (
          <Pressable
            key={t}
            onPress={() => setTab(t)}
            style={[styles.tab, tab === t && styles.tabActive]}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Macro Breakdown */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Macro Breakdown</Text>
          <View style={styles.segmentedBar}>
            <View style={[styles.seg, { flex: proPct, backgroundColor: Colors.protein }]} />
            <View style={[styles.seg, { flex: carbPct, backgroundColor: Colors.carbs }]} />
            <View style={[styles.seg, { flex: fatPct, backgroundColor: Colors.fat }]} />
          </View>
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.protein }]} />
              <Text style={styles.legendText}>Protein</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.carbs }]} />
              <Text style={styles.legendText}>Carbs</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: Colors.fat }]} />
              <Text style={styles.legendText}>Fat</Text>
            </View>
          </View>
        </View>

        {/* Meals */}
        {(['breakfast', 'lunch', 'dinner', 'snacks'] as const).map((meal) => {
          const items = MOCK_MEALS[meal];
          return (
            <View key={meal} style={styles.mealSection}>
              <Text style={styles.mealTitle}>{meal.charAt(0).toUpperCase() + meal.slice(1)}</Text>
              {items.map((food) => (
                <View key={food.id} style={styles.foodRow}>
                  <View style={styles.foodInfo}>
                    <Text style={styles.foodName}>{food.name}</Text>
                    <Text style={styles.foodServing}>{food.serving}</Text>
                  </View>
                  <View style={styles.foodRight}>
                    <View style={styles.kcalPill}>
                      <Text style={styles.kcalText}>{food.kcal}</Text>
                    </View>
                    <Pressable onPress={() => {}}>
                      <Icon name="delete" size={20} color={Colors.textMuted} />
                    </Pressable>
                  </View>
                </View>
              ))}
              <Pressable style={styles.addFoodBtn}>
                <Text style={styles.addFoodText}>+ Add Food</Text>
              </Pressable>
            </View>
          );
        })}

        {/* Water Tracker */}
        <View style={styles.waterCard}>
          <Text style={styles.waterLabel}>Water</Text>
          <View style={styles.waterRow}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <View
                key={i}
                style={[
                  styles.waterDrop,
                  i <= Math.floor((MOCK_WATER.current / MOCK_WATER.target) * 8) && styles.waterDropFilled,
                ]}
              />
            ))}
          </View>
          <Text style={styles.waterValue}>
            {MOCK_WATER.current}L / {MOCK_WATER.target}L
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: 56,
    paddingBottom: Spacing.md,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 28,
    color: Colors.text,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: Radius.full,
  },
  tabActive: {
    backgroundColor: Colors.card,
  },
  tabText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textMuted,
  },
  tabTextActive: {
    color: Colors.accent,
    fontFamily: Fonts.bodyBold,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  cardTitle: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  segmentedBar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  seg: {
    minWidth: 4,
  },
  legend: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  mealSection: {
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  mealTitle: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  foodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  foodInfo: {},
  foodName: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.text,
  },
  foodServing: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textMuted,
  },
  foodRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  kcalPill: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  kcalText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    color: Colors.accent,
  },
  addFoodBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    alignItems: 'center',
  },
  addFoodText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textMuted,
  },
  waterCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
  },
  waterLabel: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  waterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: Spacing.sm,
  },
  waterDrop: {
    width: 24,
    height: 32,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  waterDropFilled: {
    backgroundColor: Colors.nutrition,
  },
  waterValue: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
