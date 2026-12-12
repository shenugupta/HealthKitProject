
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';

import { EmptyState } from '@/components/feedback/EmptyState';
import { Button } from '@/components/ui/Button';

import { DashboardHeader } from '@/features/dashboard/components/DashboardHeader';
import { HealthMetricCard } from '@/features/dashboard/components/HealthMetricCard';
import { HealthSummary } from '@/features/dashboard/components/HealthSummary';
import { RecentMeasurements } from '@/features/dashboard/components/RecentMeasurements';

import { useDashboardMetrics } from '@/features/dashboard/hooks/useDashboardMetrics';

import type {
  HealthMetric,
  HealthMetricType,
} from '@/features/health-metrics/types/healthMetric.types';

import { Colors } from '@/theme/Colors';

export default function DashboardScreen() {
  const router = useRouter();

  const { width } = useWindowDimensions();

  const {
    metrics,
    recentMeasurements,
    totalMeasurements,
    hasMeasurements,
  } = useDashboardMetrics();

  console.log('dashboard metrices',metrics)

  const isWideScreen = width >= 768;

  const openMetric = (id: HealthMetricType) => {
    console.log('metric push called',id)
    router.push({
      pathname: '/metric/health',
      params: { id: id },
    })
  };

  const openMeasurement = (metric: HealthMetric) => {
    openMetric(metric);
  };

  const handleAddMeasurement = () => {
    router.push('/measurements/add');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.content,
        isWideScreen && styles.wideContent,
      ]}
      showsVerticalScrollIndicator={false}
    >
      <DashboardHeader userName="User" />

      <HealthSummary
        totalMeasurements={totalMeasurements}
      />

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>
            Health Metrics
          </Text>

          <Text style={styles.sectionSubtitle}>
            Your latest recorded readings
          </Text>
        </View>
      </View>

      {!hasMeasurements ? (
        <View
          style={[
            styles.metricsGrid,
            isWideScreen && styles.wideGrid,
          ]}
        >
          {metrics.map((item) => (
            <HealthMetricCard
              key={item.id}
              type={item.id}
              title={item.title}
              metric={item}
              onPress={() => openMetric(item.id)}
            />
          ))}
        </View>
      ) : (
        <EmptyState
          title="No health data"
          description="Start tracking your health by adding your first measurement."
        />
      )}

      <View style={styles.actionContainer}>
        <Button
          title="+ Add Measurement"
          onPress={handleAddMeasurement}
        />
      </View>

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>
            Recent Measurements
          </Text>

          <Text style={styles.sectionSubtitle}>
            Your latest health activity
          </Text>
        </View>

        <Pressable
          onPress={() => router.push('/(tabs)/history' as never)}
        >
          <Text style={styles.viewAll}>View all</Text>
        </Pressable>
      </View>

      <RecentMeasurements
        measurements={recentMeasurements}
        onPress={openMeasurement}
      />

      <View style={styles.bottomSpace} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: 20,
    paddingTop: 24,
  },
  wideContent: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: Colors.text,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  wideGrid: {
    justifyContent: 'flex-start',
    columnGap: 12,
  },
  actionContainer: {
    marginVertical: 18,
  },
  viewAll: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  bottomSpace: {
    height: 30,
  },
});
