import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useEffect, useState } from 'react';
import { authStore } from '@/stores/authStore';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
    const segments = useSegments();
    const router = useRouter();
    const colorScheme = useColorScheme();


  // Permet d'attendre que le premier rendu (layout) soit monté
  const [isMounted, setIsMounted] = useState(false);
    const isAuthenticated = authStore.state.isAuthenticated;
  // 1. Ce premier useEffect indique que le composant est monté graphiquement
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 2. Ce second useEffect gère uniquement les redirections de sécurité
  useEffect(() => {
    // Ne pas naviguer tant que l'application n'est pas prête ou si les segments sont vides
    if (!isMounted || !segments) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      // Pas connecté -> direction login
      router.replace('/(auth)/login');
    } else if (isAuthenticated && inAuthGroup) {
      // Connecté sur la page login -> direction accueil
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, segments, isMounted, router]);
    
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(auth)/login" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: 'modal', title: 'Modal' }}
        />
        {/* <Stack.Screen
          name="review/[id]"
          options={{
            headerShown: true,
            presentation: 'card', // Force l'animation de glissement native
            animation: 'slide_from_right',
          }}
        /> */}
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
