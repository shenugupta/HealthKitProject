
import { useMemo } from 'react';
import { mockMetrics } from '../data/mockMetrics';

export function useDashboardMetrics() {
  const metrics = useMemo(() => {
    console.log('shenu gupta mock metrices',mockMetrics)
    return mockMetrics;
  }, []);

  const latestMetrics = useMemo(() => {
    const latestByType = new Map<string, (typeof metrics)[number]>();

    metrics.forEach((metric) => {
      const existing = latestByType.get(metric.id);

      if (
        !existing ||
        new Date(metric.recordedAt).getTime() >
          new Date(existing.recordedAt).getTime()
      ) {
        latestByType.set(metric.id, metric);
      }
    });

    return Array.from(latestByType.values());
  }, [metrics]);

  const recentMeasurements = useMemo(() => {
    return [...metrics]
      .sort(
        (a, b) =>
          new Date(b.recordedAt).getTime() -
          new Date(a.recordedAt).getTime(),
      )
      .slice(0, 5);
  }, [metrics]);

  return {
    metrics,
    latestMetrics,
    recentMeasurements,
    totalMeasurements: metrics.length,
  };
}
