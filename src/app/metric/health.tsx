
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';
import { mockMetrics } from '@/features/dashboard/data/mockMetrics';
import { Colors } from '@/theme/Colors';

const metricTitles: Record<string, string> = {
  blood_pressure: 'Blood Pressure',
  heart_rate: 'Heart Rate',
  glucose: 'Blood Glucose',
  spo2: 'Blood Oxygen',
};

export default function MetricDetailScreen() {
  console.log('Metric detail page loaded 566666');
  const router = useRouter();

  // Route is /metric/[id]
  const { id } = useLocalSearchParams<{ id: string }>();
  console.log('id metirc are',id)


  console.log('mockMetrics are',mockMetrics)
  // Filter using category, not individual reading ID
  const readings = mockMetrics
    .filter((item) => item.id === id)
    .sort(
      (a, b) =>
        new Date(b.recordedAt).getTime() -
        new Date(a.recordedAt).getTime(),
    );

  const latest = readings[0];
  console.log('readings are',latest)

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.container}>
        <Text style={styles.back} onPress={() => router.back()}>
          ‹ Back
        </Text>

        <Text style={styles.title}>
          {metricTitles[id ?? ''] ?? 'Metric Details'}
        </Text>

        {latest ? (
          <>
            <View style={styles.card}>
              <Text style={styles.label}>Latest Reading</Text>

              <Text style={styles.value}>
                {id === 'blood_pressure'
                  ? `${latest.title}/${latest.recordedAt}`
                  : latest.value}
              </Text>

              <Text style={styles.unit}>{latest.unit}</Text>

              <Text style={styles.status}>
                Status: {latest.status}
              </Text>
            </View>

            <Text style={styles.sectionTitle}>
              Measurement History
            </Text>

            {readings.map((item) => (
              <View key={item.id} style={styles.historyCard}>
                <Text style={styles.historyValue}>
                  {id === 'blood_pressure'
                    ? `${item.title}/${item.unit}`
                    : item.value} {item.unit}
                </Text>

                <Text style={styles.date}>
                  {new Date(item.recordedAt).toLocaleString()}
                </Text>
              </View>
            ))}
          </>
        ) : (
          <Text style={styles.empty}>
            No measurements available.
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    padding: 20,
  },
  back: {
    color: Colors.primary,
    fontSize: 16,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    marginTop: 24,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  label: {
    color: Colors.textSecondary,
  },
  value: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 12,
  },
  unit: {
    color: Colors.textSecondary,
  },
  status: {
    color: Colors.success,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 28,
    marginBottom: 12,
  },
  historyCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  historyValue: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.text,
  },
  date: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 5,
  },
  empty: {
    color: Colors.textSecondary,
    marginTop: 24,
  },
});
