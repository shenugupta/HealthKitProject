
import { Redirect, Tabs } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { useAuthStore } from '@/features/authentication/stores/authStore';

export default function TabsLayout() {
  const status = useAuthStore((state) => state.status);

  if (status === 'checking') {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (status !== 'authenticated') {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs screenOptions={{ headerShown: false }}>
    <Tabs.Screen
      name="index"
      options={{ title: 'Dashboard' }}
    />
  
    <Tabs.Screen
      name="profile"
      options={{ title: 'Profile' }}
    />
  
    {/* <Tabs.Screen
      name="metric/[type]"
      options={{ href: null }}
    /> */}
  </Tabs>
  );
}
