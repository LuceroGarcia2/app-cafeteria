
// app/main.tsx - PANTALLA PRINCIPAL ACTUALIZADA
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

type Product = { id: string; name: string; price: number; description: string; image: any; offer?: string };
type CartItem = { id: string; product: string; size?: string; milk?: string; sweetener?: string; price: number };


const COLORS = {
  primary: '#8B4513',
  secondary: '#F5F5DC', 
  white: '#FFFFFF',
  text: '#3E2723',
  accent: '#D2B48C',
  lightBrown: '#A0522D',
};

export default function MainScreen() {
  const router = useRouter();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchText, setSearchText] = useState<string>('');

  // Datos de productos como en la imagen
  const popularProducts: Product[] = [
    { 
      id: '1', 
      name: 'Cappuccino', 
      price: 4.20, 
      description: 'With creamy milk Lorem ipsum dolor sit amet consectetur.',
      image: require('../assets/images/products/Cappuccino.jpg') 
    },
    { 
      id: '2', 
      name: 'Machiatto', 
      price: 3.80, 
      description: 'Espresso with a dollop of steamed milk',
      image: require('../assets/images/products/Macchiato.jpg') 
    },
    { 
      id: '3', 
      name: 'Latte', 
      price: 4.50, 
      description: 'Smooth espresso with steamed milk',
      image: require('../assets/images/products/latte-product.jpg') 
    },
  ];

  const specialProducts: Product[] = [
    {
      id: '4',
      name: 'Cappuccino con Chocolate',
      description: 'Cappuccino premium con salsa de chocolate',
      price: 4.53,
      image: require('../assets/images/specials/cappuccino-chocolate.jpg'),
      offer: 'Buy one get one FREE'
    },
    {
      id: '5',
      name: 'Cappuccino Oreo',
      description: 'Cappuccino con trozos de galleta Oreo',
      price: 3.90,
      image: require('../assets/images/specials/cappuccino-oreo.jpg'),
      offer: 'Special Price'
    }
  ];

  const goToCustomize = (product: Product) => {
    router.push({
      pathname: '/customize',
      params: { 
        product: JSON.stringify(product) 
      }
    });
  };

  const goToCart = () => {
    router.push({
      pathname: '/cart',
      params: { cart: JSON.stringify(cart) }
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        
        {/* Header con ubicación y búsqueda */}
        <View style={styles.header}>
          <View style={styles.locationContainer}>
            <Text style={styles.locationText}>📍 Islamabad, Pakistan</Text>
            <Text style={styles.timeText}>09:41</Text>
          </View>
          
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search coffee..."
              placeholderTextColor={COLORS.accent}
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
        </View>

        {/* Productos Populares */}
        <Text style={styles.sectionTitle}>Popular Now</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {popularProducts.map(product => (
            <TouchableOpacity 
              key={product.id} 
              style={styles.popularProductCard}
              onPress={() => goToCustomize(product)}
            >
              <Image source={product.image} style={styles.popularProductImage} />
              <View style={styles.popularProductInfo}>
                <Text style={styles.popularProductName}>{product.name}</Text>
                <Text style={styles.popularProductDescription} numberOfLines={2}>
                  {product.description}
                </Text>
                <Text style={styles.popularProductPrice}>${product.price.toFixed(2)}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Ofertas Especiales */}
        <Text style={styles.sectionTitle}>Special Offers</Text>
        {specialProducts.map(product => (
          <TouchableOpacity 
            key={product.id} 
            style={styles.specialProductCard}
            onPress={() => goToCustomize(product)}
          >
            <View style={styles.specialProductContent}>
              <View style={styles.specialProductInfo}>
                <View style={styles.offerBadge}>
                  <Text style={styles.offerText}>{product.offer}</Text>
                </View>
                <Text style={styles.specialProductName}>{product.name}</Text>
                <Text style={styles.specialProductDescription}>{product.description}</Text>
                <Text style={styles.specialProductPrice}>${product.price.toFixed(2)}</Text>
              </View>
              <Image source={product.image} style={styles.specialProductImage} />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Footer con carrito */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.cartButton} onPress={goToCart}>
          <Text style={styles.cartButtonText}>🛒 Carrito ({cart.length})</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  scrollView: {
    flex: 1,
    padding: 15,
  },
  header: {
    marginBottom: 20,
  },
  locationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  locationText: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '600',
  },
  timeText: {
    fontSize: 14,
    color: COLORS.accent,
    fontWeight: '500',
  },
  searchContainer: {
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: COLORS.accent,
    fontSize: 16,
    color: COLORS.text,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginVertical: 15,
  },
  horizontalScroll: {
    marginBottom: 20,
  },
  popularProductCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    marginRight: 15,
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  popularProductImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  popularProductInfo: {
    padding: 15,
  },
  popularProductName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5,
  },
  popularProductDescription: {
    fontSize: 12,
    color: COLORS.accent,
    marginBottom: 10,
    lineHeight: 16,
  },
  popularProductPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  specialProductCard: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  specialProductContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  specialProductInfo: {
    flex: 1,
    marginRight: 15,
  },
  offerBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  offerText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  specialProductName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5,
  },
  specialProductDescription: {
    fontSize: 14,
    color: COLORS.accent,
    marginBottom: 10,
  },
  specialProductPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  specialProductImage: {
    width: 100,
    height: 100,
    borderRadius: 15,
  },
  footer: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: COLORS.accent,
    backgroundColor: COLORS.white,
  },
  cartButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  cartButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
