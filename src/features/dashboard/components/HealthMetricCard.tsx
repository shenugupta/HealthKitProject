
import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Card } from '@/components/ui/Card';
import { Colors } from '@/theme/Colors';

import type {
    HealthMetric,
    HealthMetricType,
} from '@/features/health-metrics/types/healthMetric.types';

interface HealthMetricCardProps {
  type: HealthMetricType;
  title: string;
  metric: HealthMetric | null;
  onPress: () => void;
}

const metricIcons: Record<HealthMetricType, string> = {
  blood_pressure: '♥',
  heart_rate: '♥',
  glucose: '◉',
  spo2: '◈',
};

const metricColors: Record<HealthMetricType, string> = {
  blood_pressure: '#2563EB',
  heart_rate: '#E11D48',
  glucose: '#D97706',
  spo2: '#0891B2',
};

export function HealthMetricCard({
  type,
  title,
  metric,
  onPress,
}: HealthMetricCardProps) {

    console.log('HealthMetricCard called')
  const color = metricColors[type];

  const value = metric
    ? type === 'blood_pressure'
      ? `${metric.title}/${metric.title}`
      : metric.value.toString()
    : '--';

  const unit = metric?.unit ?? '';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${value} ${unit}`}
      style={styles.wrapper}
    >
      <Card style={styles.card}>
        <View style={styles.header}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${color}15` },
            ]}
          >
            <Text style={[styles.icon, { color }]}>
              {metricIcons[type]}
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </View>

        <Text style={styles.title}>{title}</Text>

        <View style={styles.valueContainer}>
          <Text style={styles.value}>{value}</Text>
          <Text style={styles.unit}>{unit}</Text>
        </View>

        <View style={styles.footer}>
          <View
            style={[
              styles.statusDot,
              {
                backgroundColor:
                  metric?.status === 'normal'
                    ? Colors.success
                    : Colors.textSecondary,
              },
            ]}
          />

          <Text style={styles.status}>
            {metric
              ? metric.status === 'normal'
                ? 'Recorded'
                : 'Review reading'
              : 'No readings'}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '48%',
    marginBottom: 12,
  },
  card: {
    minHeight: 160,
    padding: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 19,
    fontWeight: '700',
  },
  arrow: {
    fontSize: 24,
    color: Colors.textSecondary,
  },
  title: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 7,
    gap: 5,
  },
  value: {
    fontSize: 25,
    fontWeight: '700',
    color: Colors.text,
  },
  unit: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  status: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
});
