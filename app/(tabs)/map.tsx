import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/ui/icon';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { MOCK_GYMS } from '@/constants/data';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.mapPlaceholder}>
        <Icon name="map" size={64} color={Colors.textMuted} />
        <Text style={styles.mapText}>Map View (use react-native-maps + dark style)</Text>
      </View>

      <View style={styles.sheet}>
        <View style={styles.sheetHandle} />
        <Text style={styles.sheetTitle}>Nearby Gyms</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.gymScroll}>
          {MOCK_GYMS.map((g) => (
            <View key={g.id} style={styles.gymCard}>
              <View style={styles.gymThumb} />
              <Text style={styles.gymName}>{g.name}</Text>
              <Text style={styles.gymDistance}>{g.distance} km</Text>
              <View style={styles.gymRow}>
                <Icon name="star" size={14} color={Colors.amber} community />
                <Text style={styles.gymRating}>{g.rating}</Text>
                <View style={[styles.statusBadge, !g.open && styles.statusClosed]}>
                  <Text style={styles.statusText}>{g.open ? 'Open' : 'Closed'}</Text>
                </View>
              </View>
              <Pressable style={styles.directionsBtn}>
                <Text style={styles.directionsText}>Directions</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.searchBar}>
        <Icon name="search" size={20} color={Colors.textMuted} />
        <Text style={styles.searchPlaceholder}>Search gyms...</Text>
        <Icon name="tune" size={20} color={Colors.textMuted} community />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: Spacing.md,
  },
  sheet: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: Radius.lg * 2,
    borderTopRightRadius: Radius.lg * 2,
    padding: Spacing.lg,
    paddingBottom: 40,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.textMuted,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  sheetTitle: {
    fontFamily: Fonts.display,
    fontSize: 20,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  gymScroll: {
    marginHorizontal: -Spacing.lg,
  },
  gymCard: {
    width: 200,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginLeft: Spacing.lg,
  },
  gymThumb: {
    width: '100%',
    height: 80,
    backgroundColor: Colors.background,
    borderRadius: Radius.md,
    marginBottom: Spacing.sm,
  },
  gymName: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    color: Colors.text,
  },
  gymDistance: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  gymRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  gymRating: {
    fontFamily: Fonts.body,
    fontSize: 12,
    color: Colors.text,
  },
  statusBadge: {
    marginLeft: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: Colors.nutrition,
    borderRadius: 4,
  },
  statusClosed: {
    backgroundColor: Colors.warning,
  },
  statusText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 10,
    color: Colors.background,
  },
  directionsBtn: {
    marginTop: Spacing.sm,
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: Colors.accent,
    borderRadius: Radius.md,
  },
  directionsText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 12,
    color: Colors.background,
  },
  searchBar: {
    position: 'absolute',
    top: 56,
    left: Spacing.lg,
    right: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchPlaceholder: {
    flex: 1,
    fontFamily: Fonts.body,
    fontSize: 14,
    color: Colors.textMuted,
  },
});
