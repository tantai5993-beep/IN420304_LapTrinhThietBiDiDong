import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import CafeCard from './CafeCard';
import type { Cafe } from './types';
import { colors, radius, space } from './theme';

const CAFES: Cafe[] = [
  { id: '1', name: 'Hoa Sen Coffee', address: '12 Đường Sen', rating: 4.6 },
  { id: '2', name: 'Góc Phố', address: '34 Đường Phố', rating: 4.2 },
  { id: '3', name: 'Mộc Cà Phê', address: '5 Hẻm Mộc', rating: 4.8 },
  { id: '4', name: 'Nắng Sớm', address: '78 Đường Nắng', rating: 4.4 },
];

export default function App() {
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const { width } = useWindowDimensions();
  const wide = width >= 600;

  function toggleLike(id: string) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Banner header rực rỡ */}
      <View style={styles.banner}>
        <View>
          <Text style={styles.subtitle}>KHÁM PHÁ</Text>
          <Text style={styles.title}>Cà phê gần tôi</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillText}>♥ {likedIds.length}</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {CAFES.map((cafe) => (
          <CafeCard
            key={cafe.id}
            cafe={cafe}
            style={{ width: wide ? '48%' : '100%' }}
            liked={likedIds.includes(cafe.id)}
            onToggleLike={() => toggleLike(cafe.id)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: space.md,
    paddingTop: 24,
    paddingBottom: space.xl,
  },
  banner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.brand, // Nền tím indigo nổi bật
    borderRadius: radius.card,
    padding: space.lg,
    marginBottom: space.lg,
    shadowColor: colors.brand,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 10,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#C7D2FE',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  pill: {
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  pillText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: space.md,
  },
});