
import { useMemo } from 'react';

import { mockMetrics } from '../data/mockMetrics';
import { useMeasurementsStore } from '@/features/health-metrics/store/useMeasurementsStore';

export function useDashboardMetrics() {
  // Subscribe to Zustand: dashboard updates automatically when a reading is added.
  const measurements = useMeasurementsStore(
    (state) => state.measurements,
  );

  // Update dashboard summary cards using the latest saved readings.
  const metrics = useMemo(() => {
    return mockMetrics.map((metric) => {
      const latestMeasurement = measurements
        .filter((item) => item.type === metric.id)
        .sort(
          (a, b) =>
            new Date(b.recordedAt).getTime() -
            new Date(a.recordedAt).getTime(),
        )[0];

      if (!latestMeasurement) {
        return metric;
      }

      const displayValue =
        metric.id === 'blood-pressure' &&
        latestMeasurement.secondaryValue !== undefined
          ? `${latestMeasurement.value}/${latestMeasurement.secondaryValue}`
          : String(latestMeasurement.value);

      return {
        ...metric,
        value: displayValue,
        recordedAt: latestMeasurement.recordedAt,
        history: [
          ...metric.history,
          latestMeasurement.value,
        ],
        historyLabels: [
          ...metric.historyLabels,
          new Date(latestMeasurement.recordedAt).toLocaleDateString(),
        ],
      };
    });
  }, [measurements]);

  // Show actual saved readings, newest first.
  const recentMeasurements = useMemo(() => {
    return [...measurements]
      .sort(
        (a, b) =>
          new Date(b.recordedAt).getTime() -
          new Date(a.recordedAt).getTime(),
      )
      .slice(0, 5);
  }, [measurements]);

  return {
    metrics,
    latestMetrics: metrics,
    recentMeasurements,
    totalMeasurements: measurements.length,
  };
}
