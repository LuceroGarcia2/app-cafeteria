
// app/customize.tsx - PANTALLA DE PERSONALIZACIÓN
import { useRouter, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const COLORS = {
  primary: '#8B4513',
  secondary: '#F5F5DC', 
  white: '#FFFFFF',
  text: '#3E2723',
  accent: '#D2B48C',
};

export default function CustomizeScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const productParam = params.product as string | undefined;
  const product = productParam ? JSON.parse(productParam) : null;
  
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedMilk, setSelectedMilk] = useState<string>('');
  const [selectedSweetener, setSelectedSweetener] = useState<string>('');

  const sizes = [
    { id: 'S', name: 'S', volume: '250 mL' },
    { id: 'M', name: 'M', volume: '270 mL' },
    { id: 'L', name: 'L', volume: '450 mL' }
  ];

  const milkTypes = ['Entera', 'Deslactosada', 'Almendra', 'Avena'];
  const sweeteners = ['Azúcar', 'Stevia', 'Miel', 'Sin endulzante'];

  const addToCart = () => {
    if (selectedSize && selectedMilk && selectedSweetener) {
      Alert.alert('¡Éxito!', `${product.name} agregado al carrito`);
      router.back();
    } else {
      Alert.alert('Error', 'Por favor completa todas las opciones');
    }
  };

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Producto no encontrado</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        
        {/* Información del Producto */}
        <View style={styles.productHeader}>
          <Image source={product.image} style={styles.productImage} />
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productDescription}>
              {product.description || 'With creamy milk Lorem ipsum dolor sit amet consectetur. Sem ultrices eu ipsum pretium.'}
            </Text>
            <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
          </View>
        </View>

        {/* Personalización */}
        <View style={styles.customizationContainer}>
          <Text style={styles.customizationTitle}>Personaliza tu {product.name}</Text>

          {/* Tamaño */}
          <View style={styles.optionSection}>
            <Text style={styles.optionTitle}>Tamaño</Text>
            <View style={styles.optionsGrid}>
              {sizes.map(size => (
                <TouchableOpacity
                  key={size.id}
                  style={[
                    styles.sizeOption,
                    selectedSize === size.id && styles.selectedOption
                  ]}
                  onPress={() => setSelectedSize(size.id)}
                >
                  <Text style={[
                    styles.sizeText,
                    selectedSize === size.id && styles.selectedOptionText
                  ]}>
                    {size.name}
                  </Text>
                  <Text style={[
                    styles.volumeText,
                    selectedSize === size.id && styles.selectedOptionText
                  ]}>
                    {size.volume}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Tipo de Leche */}
          <View style={styles.optionSection}>
            <Text style={styles.optionTitle}>Choose Milk</Text>
            <View style={styles.optionsContainer}>
              {milkTypes.map(milk => (
                <TouchableOpacity
                  key={milk}
                  style={[
                    styles.optionButton,
                    selectedMilk === milk && styles.selectedOption
                  ]}
                  onPress={() => setSelectedMilk(milk)}
                >
                  <Text style={[
                    styles.optionText,
                    selectedMilk === milk && styles.selectedOptionText
                  ]}>
                    {milk}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Endulzante */}
          <View style={styles.optionSection}>
            <Text style={styles.optionTitle}>Endulzante</Text>
            <View style={styles.optionsContainer}>
              {sweeteners.map(sweetener => (
                <TouchableOpacity
                  key={sweetener}
                  style={[
                    styles.optionButton,
                    selectedSweetener === sweetener && styles.selectedOption
                  ]}
                  onPress={() => setSelectedSweetener(sweetener)}
                >
                  <Text style={[
                    styles.optionText,
                    selectedSweetener === sweetener && styles.selectedOptionText
                  ]}>
                    {sweetener}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Botón Agregar al Carrito */}
          <TouchableOpacity 
            style={[
              styles.addToCartButton,
              (!selectedSize || !selectedMilk || !selectedSweetener) && styles.disabledButton
            ]} 
            onPress={addToCart}
            disabled={!selectedSize || !selectedMilk || !selectedSweetener}
          >
            <Text style={styles.addToCartText}>
              Agregar al Carrito - ${product.price.toFixed(2)}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  productHeader: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 15,
    marginRight: 15,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 8,
  },
  productDescription: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: 10,
  },
  productPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  customizationContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  customizationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 25,
    textAlign: 'center',
  },
  optionSection: {
    marginBottom: 25,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 15,
  },
  optionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sizeOption: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginHorizontal: 5,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedOption: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  sizeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5,
  },
  volumeText: {
    fontSize: 12,
    color: COLORS.accent,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  optionButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text,
  },
  selectedOptionText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  addToCartButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  addToCartText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
