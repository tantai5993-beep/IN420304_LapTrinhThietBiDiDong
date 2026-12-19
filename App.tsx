import { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import CafeCard from './CafeCard';
import type { Cafe } from './types';

// Đổi dữ liệu theo đề tài nhóm (ví dụ: Quán ăn gần tôi)
const CAFES: Cafe[] = [
  { id: '1', name: 'Phở Hà Nội', address: '12 Lê Lợi', rating: 4.7 },
  { id: '2', name: 'Bún Chả Cô Hạnh', address: '34 Nguyễn Trãi', rating: 4.5 },
  { id: '3', name: 'Cơm Tấm Sườn Bì', address: '56 Điện Biên Phủ', rating: 4.8 },
];

export default function App() {
  const [likedIds, setLikedIds] = useState<string[]>([]);

  function toggleLike(id: string) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Quán ăn gần tôi</Text>
      <Text style={styles.sub}>Đã thích: {likedIds.length}</Text>
      {CAFES.map((cafe) => (
        <CafeCard
          key={cafe.id}
          cafe={cafe}
          liked={likedIds.includes(cafe.id)}
          onToggleLike={() => toggleLike(cafe.id)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 64,
    backgroundColor: '#FFF8E1', // Đổi màu nền sang vàng kem ấm áp
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#E65100', // Màu chữ tiêu đề cam đậm
  },
  sub: {
    marginTop: 4,
    marginBottom: 16,
    color: '#8D6E63', // Màu chữ phụ nâu nhạt
  },
});