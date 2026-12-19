import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import type { Cafe } from './types';
import { colors, radius, space } from './theme';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
  style?: StyleProp<ViewStyle>;
}

// Màu avatar khác nhau cho từng quán
const AVATAR_COLORS = ['#4F46E5', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'];

export default function CafeCard({ cafe, liked, onToggleLike, style }: CafeCardProps) {
  const avatarColor = AVATAR_COLORS[Number(cafe.id) % AVATAR_COLORS.length];

  return (
    <View style={[styles.card, style]}>
      <View style={[styles.avatar, { backgroundColor: avatarColor }]}>
        <Text style={styles.avatarText}>{cafe.name[0]}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{cafe.name}</Text>
        <Text style={styles.address} numberOfLines={1}>{cafe.address}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>★ {cafe.rating}</Text>
        </View>
      </View>

      <Pressable
        onPress={onToggleLike}
        hitSlop={12}
        style={[styles.heartBtn, liked && styles.heartBtnActive]}
      >
        <Text style={[styles.heart, liked && styles.heartActive]}>
          {liked ? '♥' : '♡'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.md,
    marginBottom: space.sm,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: space.md,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: '800', color: colors.ink },
  address: { fontSize: 13, color: colors.mute, marginVertical: 4 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.starBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  badgeText: { fontSize: 12, fontWeight: '700', color: colors.star },
  heartBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },
  heartBtnActive: {
    backgroundColor: '#FEE2E2',
  },
  heart: { fontSize: 22, color: colors.mute },
  heartActive: { color: colors.accent },
});