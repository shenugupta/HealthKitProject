
import { useEffect } from 'react';
import { Stack } from 'expo-router';

import { useAuthStore } from '@/features/authentication/stores/authStore';

export default function RootLayout() {
  const initializeAuth = useAuthStore(
    (state) => state.initializeAuth,
  );

  useEffect(() => {
    void initializeAuth();
  }, [initializeAuth]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="explore" />
    </Stack>
  );
}
