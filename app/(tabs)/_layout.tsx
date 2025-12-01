// app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="main" options={{ title: 'COFFEE MENU', headerTintColor: '#8B4513' }} />
      <Stack.Screen name="customize" options={{ title: 'Personalizar', headerTintColor: '#8B4513' }} />
      <Stack.Screen name="cart" options={{ title: 'Carrito', headerTintColor: '#8B4513' }} />
    </Stack>
  );
}