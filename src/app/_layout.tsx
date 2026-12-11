
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="measurements/add"
        options={{
          title: 'Add Measurement',
          presentation: 'card',
        }}
      />
    </Stack>
  );
}
