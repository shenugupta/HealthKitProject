
import { Text, StyleSheet } from 'react-native';

import ScreenContainer from '@/components/layout/ScreenContainer';

export default function DashboardScreen() {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Health Dashboard</Text>
      <Text>Welcome to HealthMonitor.</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
});
