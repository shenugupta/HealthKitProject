import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="metric/[id]"
        options={{ title: 'Metric Details' }}
      />
      <Stack.Screen name="measurements/add" options={{ title: 'Add Measurement' }} />
    </Stack>
  );
}