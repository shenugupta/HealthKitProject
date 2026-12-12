
import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { HealthTrendChart } from '@/features/health-metrics/components/HealthTrendChart';
import { useHealthMetricDetail } from '@/features/health-metrics/hooks/useHealthMetrics';

import type {
  MetricPeriod,
  MetricType,
} from '@/features/health-metrics/types/healthMetric.types';

const metricTypes: MetricType[] = [
  'heart-rate',
  'blood-oxygen',
  'blood-pressure',
  'temperature',
  'steps',
  'sleep',
];

const periods: { label: string; value: MetricPeriod }[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
];

export default function MetricDetailScreen() {
  console.log('metric detail page loaded')
  const router = useRouter();
  const { type } = useLocalSearchParams<{ type: string }>();
  console.log('route params',type)

  const [period, setPeriod] = useState<MetricPeriod>('day');

  const isValidType = metricTypes.includes(type as MetricType);

  const {
    metric,
    isLoading,
    error,
  } = useHealthMetricDetail(
    isValidType ? (type as MetricType) : 'heart-rate',
    period,
  );

  if (!isValidType) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Invalid health metric.</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Pressable onPress={() => router.back()}>
        <Text style={styles.backText}>‹ Back to Dashboard</Text>
      </Pressable>

      {isLoading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={styles.loading}>Loading metric...</Text>
        </View>
      ) : error || !metric ? (
        <View style={styles.center}>
          <Text style={styles.error}>
            {error ?? 'Metric not available.'}
          </Text>
        </View>
      ) : (
        <>
          <Text style={styles.title}>{metric.title}</Text>
          <Text style={styles.description}>{metric.description}</Text>

          <View style={styles.valueCard}>
            <Text style={styles.valueLabel}>Latest reading</Text>

            <View style={styles.valueRow}>
              <Text style={styles.value}>{metric.value}</Text>
              <Text style={styles.unit}>{metric.unit}</Text>
            </View>

            <Text style={styles.timestamp}>
              Recorded: {new Date(metric.recordedAt).toLocaleString()}
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Health Trends</Text>

          <View style={styles.periodContainer}>
            {periods.map((item) => (
              <Pressable
                key={item.value}
                onPress={() => setPeriod(item.value)}
                style={[
                  styles.periodButton,
                  period === item.value && styles.selectedPeriod,
                ]}
              >
                <Text
                  style={[
                    styles.periodText,
                    period === item.value && styles.selectedPeriodText,
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>

          <HealthTrendChart
            values={metric.history}
            labels={metric.historyLabels}
            unit={metric.unit}
          />

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>About this measurement</Text>
            <Text style={styles.infoDescription}>
              This screen currently uses simulated readings for
              development. Actual measurements will be connected
              to health devices or a backend in a later milestone.
            </Text>
          </View>
        </>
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
    paddingBottom: 40,
  },
  backText: {
    color: '#2563EB',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 24,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: '#0F172A',
  },
  description: {
    color: '#64748B',
    marginTop: 6,
  },
  valueCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  valueLabel: {
    color: '#64748B',
    fontSize: 13,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 10,
  },
  value: {
    color: '#0F172A',
    fontSize: 36,
    fontWeight: '700',
  },
  unit: {
    color: '#64748B',
    marginLeft: 8,
  },
  timestamp: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 30,
    marginBottom: 16,
  },
  periodContainer: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    padding: 4,
    borderRadius: 10,
    marginBottom: 16,
  },
  periodButton: {
    flex: 1,
    padding: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  selectedPeriod: {
    backgroundColor: '#FFFFFF',
  },
  periodText: {
    color: '#64748B',
    fontWeight: '600',
  },
  selectedPeriodText: {
    color: '#2563EB',
  },
  infoCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  infoTitle: {
    color: '#1E40AF',
    fontWeight: '700',
  },
  infoDescription: {
    color: '#475569',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loading: {
    color: '#64748B',
    marginTop: 12,
  },
  error: {
    color: '#DC2626',
  },
});
