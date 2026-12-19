import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cà phê gần tôi</Text>
      <Text style={styles.subtitle}>Bài 1: Tổng quan lập trình di động</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E0F7FA', // Màu nền xanh ngọc nhạt (đã đổi theo thử thách)
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#00695C', // Màu chữ xanh đậm
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#004D40',
  },
});