
import { EmptyState } from '@/components/feedback/EmptyState';
import { Colors } from '@/theme/Colors';
import { StyleSheet, Text, View } from 'react-native';

interface RecentMeasurementsProps {
  measurements: {
    id: string;
    type: string;
    value: string | number;
    unit: string;
    recordedAt: string;
  }[];
}

export function RecentMeasurements({
  measurements,
}: RecentMeasurementsProps) {
  if (measurements.length === 0) {
    return (
      <EmptyState
        title="No measurements yet"
        description="Your recent health measurements will appear here."
      />
    );
  }

  return (
    <View style={styles.container}>
      {measurements.map((item) => (
        <View key={item.id} style={styles.item}>
          <View>
            <Text style={styles.type}>{item.type}</Text>
            <Text style={styles.date}>
              {new Date(item.recordedAt).toLocaleDateString()}
            </Text>
          </View>
          <Text style={styles.value}>
            {item.value} {item.unit}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  item: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  type: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  date: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },
  value: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
});
