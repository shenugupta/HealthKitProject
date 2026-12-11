
import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Card } from '@/components/ui/Card';
import { Colors } from '@/theme/Colors';

interface HealthSummaryProps {
  totalMeasurements: number;
}

export function HealthSummary({
  totalMeasurements,
}: HealthSummaryProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>
            Health Overview
          </Text>

          <Text style={styles.subtitle}>
            Your recorded health measurements
          </Text>
        </View>

        <Text style={styles.icon}>✚</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <View>
          <Text style={styles.count}>
            {totalMeasurements}
          </Text>

          <Text style={styles.label}>
            Total measurements
          </Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.infoText}>
            Keep tracking your health regularly.
          </Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primaryLight,
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heading: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 5,
  },
  icon: {
    fontSize: 25,
    color: Colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: '#BFDBFE',
    marginVertical: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  count: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.primary,
  },
  label: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  info: {
    maxWidth: '55%',
  },
  infoText: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
});
