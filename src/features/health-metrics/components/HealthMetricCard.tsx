
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { HealthMetric } from '../types/healthMetric.types';

interface Props {
  metric: HealthMetric;
  onPress: () => void;
}

const metricIcons: Record<HealthMetric['id'], string> = {
  'heart-rate': '♥',
  'blood-oxygen': '◉',
  'blood-pressure': '↕',
  temperature: '♨',
  steps: '👣',
  sleep: '☾',
};

export function HealthMetricCard({ metric, onPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${metric.title}, ${metric.value} ${metric.unit}`}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>
            {metricIcons[metric.id]}
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </View>

      <Text style={styles.title}>{metric.title}</Text>

      <View style={styles.valueContainer}>
        <Text style={styles.value}>{metric.value}</Text>
        <Text style={styles.unit}>{metric.unit}</Text>
      </View>

      <Text style={styles.status}>{metric.status}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    width: '48%',
    minHeight: 150,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  pressed: {
    opacity: 0.75,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    color: '#2563EB',
    fontSize: 20,
  },
  arrow: {
    color: '#94A3B8',
    fontSize: 24,
  },
  title: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 12,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    marginTop: 5,
  },
  value: {
    fontSize: 25,
    fontWeight: '700',
    color: '#0F172A',
  },
  unit: {
    fontSize: 11,
    color: '#64748B',
    marginLeft: 4,
  },
  status: {
    fontSize: 11,
    color: '#16A34A',
    marginTop: 7,
  },
});
