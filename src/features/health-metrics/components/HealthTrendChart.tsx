
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  values: number[];
  labels: string[];
  unit: string;
}

export function HealthTrendChart({
  values,
  labels,
  unit,
}: Props) {
  const maxValue = Math.max(...values, 1);

  return (
    <View style={styles.container}>
      <View style={styles.chart}>
        {values.map((value, index) => {
          const height = Math.max((value / maxValue) * 140, 4);

          return (
            <View key={`${labels[index]}-${index}`} style={styles.column}>
              <Text style={styles.value}>
                {Number.isInteger(value)
                  ? value.toLocaleString()
                  : value.toFixed(1)}
              </Text>

              <View style={styles.barArea}>
                <View style={[styles.bar, { height }]} />
              </View>

              <Text style={styles.label}>{labels[index]}</Text>
            </View>
          );
        })}
      </View>

      <Text style={styles.unit}>Measurement: {unit}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    minHeight: 190,
  },
  column: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  value: {
    fontSize: 9,
    color: '#64748B',
    marginBottom: 5,
  },
  barArea: {
    height: 145,
    justifyContent: 'flex-end',
  },
  bar: {
    width: 16,
    backgroundColor: '#3B82F6',
    borderRadius: 6,
  },
  label: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 8,
  },
  unit: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 12,
  },
});
