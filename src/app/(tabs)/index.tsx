
import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useAuthStore } from '@/features/authentication/stores/authStore';

import { HealthMetricCard } from '@/features/health-metrics/components/HealthMetricCard';
import { useHealthMetrics } from '@/features/health-metrics/hooks/useHealthMetrics';

export default function DashboardScreen() {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const { metrics, isLoading, error, refresh } = useHealthMetrics();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good day,</Text>
          <Text style={styles.name}>{user?.name ?? 'User'}</Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.charAt(0).toUpperCase() ?? 'U'}
          </Text>
        </View>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Your Health Overview</Text>
        <Text style={styles.summaryDescription}>
          Here is your latest health information.
        </Text>
        <Text style={styles.summaryNote}>
          Sample data for demonstration only
        </Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Health Metrics</Text>

        <Pressable onPress={refresh}>
          <Text style={styles.refresh}>Refresh</Text>
        </Pressable>
      </View>

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={styles.loadingText}>Loading health metrics...</Text>
        </View>
      ) : error ? (
        <View style={styles.messageContainer}>
          <Text style={styles.error}>{error}</Text>
          <Pressable onPress={refresh}>
            <Text style={styles.refresh}>Try again</Text>
          </Pressable>
        </View>
      ) : metrics.length === 0 ? (
        <View style={styles.messageContainer}>
          <Text style={styles.empty}>No health readings available.</Text>
        </View>
      ) : (
        <View style={styles.grid}>
          {metrics.map((metric) => (
            <HealthMetricCard
              key={metric.id}
              metric={metric}
              onPress={() => {
                console.log('Metric card pressed:666', metric);
              
                router.push({
                  pathname: '/metric/[id]',
                  params: { id: metric.id },
                });
              }}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    color: '#64748B',
    fontSize: 14,
  },
  name: {
    color: '#0F172A',
    fontSize: 23,
    fontWeight: '700',
    marginTop: 4,
  },
  avatar: {
    width: 44,
    height: 44,
    backgroundColor: '#DBEAFE',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#1D4ED8',
    fontSize: 18,
    fontWeight: '700',
  },
  summaryCard: {
    backgroundColor: '#1D4ED8',
    padding: 20,
    borderRadius: 18,
    marginTop: 26,
  },
  summaryTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
  },
  summaryDescription: {
    color: '#DBEAFE',
    marginTop: 8,
    fontSize: 13,
  },
  summaryNote: {
    color: '#BFDBFE',
    marginTop: 14,
    fontSize: 11,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#0F172A',
    fontSize: 19,
    fontWeight: '700',
  },
  refresh: {
    color: '#2563EB',
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  center: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    color: '#64748B',
    marginTop: 12,
  },
  messageContainer: {
    padding: 20,
    alignItems: 'center',
  },
  error: {
    color: '#DC2626',
    marginBottom: 12,
  },
  empty: {
    color: '#64748B',
  },
});
