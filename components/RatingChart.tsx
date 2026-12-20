import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

interface RatingChartProps {
  counts: number[];
}

// Vertical bar chart built from plain Views: counts[0] is 1 star ... counts[4] is 5 stars
export default function RatingChart({ counts }: RatingChartProps) {
  const max = Math.max(...counts, 1);

  return (
    <View style={styles.wrap}>
      {[1, 2, 3, 4, 5].map((star) => {
        const n = counts[star - 1];
        const heightPercent = (n / max) * 100;
        return (
          <View key={star} style={styles.col}>
            <Text style={styles.count}>{n}</Text>
            <View style={styles.track}>
              <View style={[styles.bar, { height: `${heightPercent}%` }]} />
            </View>
            <Text style={styles.label}>{star}★</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: 140,
    gap: 8,
  },
  col: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    height: '100%',
  },
  count: {
    fontSize: 12,
    color: colors.mute,
    fontWeight: '600',
  },
  track: {
    width: '100%',
    maxWidth: 32,
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: '#e0e0e5',
    borderRadius: 6,
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    borderRadius: 6,
    backgroundColor: colors.star,
  },
  label: {
    fontSize: 12,
    color: colors.mute,
    fontWeight: '600',
  },
});