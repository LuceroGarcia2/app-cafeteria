import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, Link, useRouter } from 'expo-router';

export default function CartScreen() {
  const params = useLocalSearchParams();
  const cartParam = params.cart as string | undefined;
  const router = useRouter();
  let items: any[] = [];
  try {
    if (cartParam) items = JSON.parse(cartParam);
  } catch (e) {
    // ignore parse errors
  }

  const total = items.reduce((sum, it) => sum + (Number(it.price) || 0), 0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Carrito</Text>
      </View>

      <ScrollView style={styles.list}>
        {items.length === 0 ? (
          <Text style={styles.empty}>No hay items en el carrito.</Text>
        ) : (
          items.map((it, idx) => (
            <View key={it.id ?? idx} style={styles.item}>
              <Text style={styles.itemText}>{it.product} — {it.size} — {it.milk} — {it.sweetener}</Text>
              <Text style={styles.price}>${Number(it.price).toFixed(2)}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <View style={styles.totalContainer}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
      </View>

      <Link href="/" style={styles.link}>Volver</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F5F5DC' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  backButton: { paddingVertical: 6, paddingHorizontal: 8, marginRight: 8 },
  backText: { color: '#8B4513', fontSize: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 6, color: '#8B4513' },
  list: { flex: 1 },
  empty: { color: '#3E2723' },
  item: { backgroundColor: '#FFFFFF', padding: 12, borderRadius: 8, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between' },
  itemText: { color: '#3E2723' },
  price: { color: '#8B4513', fontWeight: 'bold' },
  totalContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, backgroundColor: '#FFFFFF', borderRadius: 8, marginTop: 8 },
  totalLabel: { color: '#3E2723', fontSize: 16, fontWeight: '600' },
  totalValue: { color: '#8B4513', fontSize: 18, fontWeight: '700' },
  link: { marginTop: 12, color: '#8B4513' },
});
